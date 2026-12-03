"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { supabase } from "@/utils/supabase/client";
import { checkEmailRole } from "@/lib/authRoleCheck";

// ── Types ───────────────────────────────────────────────────────────────────
export interface SupplierUser {
  id: string;
  name: string;
  email: string;
  companyName?: string;
  phone?: string;
  location?: string;
  logoUrl?: string;
  role: "supplier";
}

interface SupplierAuthContextType {
  supplierUser: SupplierUser | null;
  isSupplierLoading: boolean;
  supplierLogin: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  supplierLogout: () => void;
  updateSupplierUser: (updates: Partial<SupplierUser>) => void;
  registerSupplier: (
    user: SupplierUser,
    password?: string
  ) => Promise<{ success: boolean; error?: string }>;
  // Login modal controls
  isSupplierLoginOpen: boolean;
  openSupplierLogin: () => void;
  closeSupplierLogin: () => void;
}

// ── Context ──────────────────────────────────────────────────────────────────
const SupplierAuthContext = createContext<SupplierAuthContextType | undefined>(
  undefined
);

export function SupplierAuthProvider({ children }: { children: ReactNode }) {
  const [supplierUser, setSupplierUser] = useState<SupplierUser | null>(null);
  const [isSupplierLoading, setIsSupplierLoading] = useState(true);
  const [isSupplierLoginOpen, setIsSupplierLoginOpen] = useState(false);

  // Listen to Supabase Auth State
  useEffect(() => {
    let mounted = true;

    const fetchProfile = async (userId: string, email: string) => {
      try {
        const cleanEmail = email.trim().toLowerCase();

        // 1. Strictly reject buyer accounts — a buyer must never load into the seller portal
        const [buyerByIdRes, roleStatus] = await Promise.all([
          supabase.from('buyers').select('id').eq('id', userId).maybeSingle(),
          checkEmailRole(supabase, cleanEmail),
        ]);

        if (buyerByIdRes.data || roleStatus.isBuyer) {
          if (!mounted) return;
          setSupplierUser(null);
          if (typeof window !== 'undefined') {
            localStorage.removeItem('kifaru_supplier_user');
          }
          return;
        }

        // 2. Check suppliers by UUID or email
        let { data } = await supabase
          .from('suppliers')
          .select('*')
          .eq('id', userId)
          .maybeSingle();

        if (!data) {
          const { data: byEmail } = await supabase
            .from('suppliers')
            .select('*')
            .ilike('email', cleanEmail)
            .maybeSingle();
          data = byEmail;
        }

        if (!mounted) return;

        if (data) {
          const loadedUser: SupplierUser = {
            id: data.id || userId,
            name: data.name || data.company_name || cleanEmail,
            email: data.email || cleanEmail,
            companyName: data.company_name || data.name,
            phone: data.phone || undefined,
            location: data.location || undefined,
            logoUrl: data.logo_url || undefined,
            role: "supplier",
          };
          setSupplierUser(loadedUser);
          if (typeof window !== 'undefined') {
            localStorage.setItem('kifaru_supplier_user', JSON.stringify(loadedUser));
          }
        } else {
          setSupplierUser(null);
          if (typeof window !== 'undefined') {
            localStorage.removeItem('kifaru_supplier_user');
          }
        }
      } catch (err) {
        console.error("Failed to fetch supplier profile:", err);
        if (mounted) setSupplierUser(null);
      } finally {
        if (mounted) setIsSupplierLoading(false);
      }
    };

    // Safety timeout: max 3.5s wait to avoid getting stuck on a loading spinner indefinitely
    const safetyTimer = setTimeout(() => {
      if (mounted) {
        setIsSupplierLoading(false);
      }
    }, 3500);

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!mounted) return;
      if (session?.user) {
        fetchProfile(session.user.id, session.user.email || '');
      } else {
        // Only allow demo session fallback if explicitly sup_demo_001; purge stale cached sessions
        if (typeof window !== 'undefined') {
          const stored = localStorage.getItem('kifaru_supplier_user');
          if (stored) {
            try {
              const parsed = JSON.parse(stored);
              if (parsed?.id === 'sup_demo_001') {
                setSupplierUser(parsed);
              } else {
                localStorage.removeItem('kifaru_supplier_user');
                setSupplierUser(null);
              }
            } catch {
              localStorage.removeItem('kifaru_supplier_user');
              setSupplierUser(null);
            }
          } else {
            setSupplierUser(null);
          }
        } else {
          setSupplierUser(null);
        }
        setIsSupplierLoading(false);
      }
    }).catch((err) => {
      console.error("Session get error:", err);
      if (mounted) {
        setIsSupplierLoading(false);
      }
    });

    // Listen for auth changes (login, logout, etc)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        if (session?.user) {
          fetchProfile(session.user.id, session.user.email || '');
        } else {
          setSupplierUser(null);
          if (typeof window !== 'undefined') {
            localStorage.removeItem('kifaru_supplier_user');
          }
          setIsSupplierLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      clearTimeout(safetyTimer);
      subscription.unsubscribe();
    };
  }, []);

  const supplierLogin = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ success: boolean; error?: string }> => {
      const cleanEmail = email.trim().toLowerCase();

      // 1. Pre-check: never allow buyer-registered emails to log in as a seller
      const preCheck = await checkEmailRole(supabase, cleanEmail);
      if (preCheck.isBuyer) {
        return {
          success: false,
          error:
            "This email is registered as a buyer account. Buyer emails cannot be used as seller accounts. Please register a separate business email via Sell With Us.",
        };
      }

      // 2. Authenticate with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (authError || !authData.user) {
        if (authError?.message?.toLowerCase().includes("invalid login credentials")) {
          return { success: false, error: "Invalid email or password. Please verify your credentials." };
        }
        return { success: false, error: authError?.message || "Failed to log in." };
      }

      const user = authData.user;

      // 3. Re-verify they do NOT belong to buyers and DO have a real suppliers profile
      const [{ data: buyerRecord }, { data: supplierById }, { data: supplierByEmail }] =
        await Promise.all([
          supabase.from('buyers').select('id').eq('id', user.id).maybeSingle(),
          supabase.from('suppliers').select('*').eq('id', user.id).maybeSingle(),
          supabase.from('suppliers').select('*').ilike('email', cleanEmail).maybeSingle(),
        ]);

      const supplierProfile = supplierById || supplierByEmail;

      if (buyerRecord || !supplierProfile) {
        await supabase.auth.signOut();
        if (typeof window !== 'undefined') {
          localStorage.removeItem('kifaru_supplier_user');
        }
        setSupplierUser(null);
        return {
          success: false,
          error: buyerRecord
            ? "This email belongs to a buyer account and cannot access the seller portal."
            : "No seller account found for this email. Please register via Sell With Us using a dedicated business email.",
        };
      }

      const loadedUser: SupplierUser = {
        id: supplierProfile.id || user.id,
        name: supplierProfile.name || supplierProfile.company_name || cleanEmail,
        email: supplierProfile.email || cleanEmail,
        companyName: supplierProfile.company_name || supplierProfile.name,
        phone: supplierProfile.phone || undefined,
        location: supplierProfile.location || undefined,
        logoUrl: supplierProfile.logo_url || undefined,
        role: "supplier",
      };

      setSupplierUser(loadedUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('kifaru_supplier_user', JSON.stringify(loadedUser));
      }

      return { success: true };
    },
    []
  );

  // ── Logout ──
  const supplierLogout = useCallback(async () => {
    await supabase.auth.signOut();
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kifaru_supplier_user');
    }
    setSupplierUser(null);
  }, []);

  const updateSupplierUser = useCallback((updates: Partial<SupplierUser>) => {
    setSupplierUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, ...updates };
      if (typeof window !== 'undefined') {
        localStorage.setItem('kifaru_supplier_user', JSON.stringify(updated));
      }
      return updated;
    });
  }, []);

  const registerSupplier = useCallback(
    async (
      user: SupplierUser,
      password?: string
    ): Promise<{ success: boolean; error?: string }> => {
      const cleanEmail = (user.email || '').trim().toLowerCase();

      if (!cleanEmail || !password) {
        return { success: false, error: "Email and password are required." };
      }

      try {
        // Reject emails already registered as buyer or existing supplier
        const { isBuyer, isSupplier } = await checkEmailRole(supabase, cleanEmail);
        if (isBuyer) {
          return {
            success: false,
            error: "This email is already registered as a buyer account. Buyer emails cannot be registered as sellers.",
          };
        }
        if (isSupplier) {
          return {
            success: false,
            error: "A seller account already exists for this email. Please sign in via Supplier Login.",
          };
        }

        const { data: authData, error: signUpError } = await supabase.auth.signUp({
          email: cleanEmail,
          password: password,
          options: {
            data: {
              company_name: user.companyName,
              name: user.name,
              country: user.location,
              phone: user.phone,
              role: 'supplier',
            }
          }
        });

        const hasExistingIdentity =
          Array.isArray(authData?.user?.identities) && authData.user.identities.length === 0;

        if (signUpError || !authData?.user?.id || hasExistingIdentity) {
          return {
            success: false,
            error:
              signUpError?.message ||
              "This email is already registered on KifaruTrade. Please use a separate email for your seller account.",
          };
        }

        const targetId = authData.user.id;
        const { error: insertError } = await supabase
          .from('suppliers')
          .upsert([
            {
              id: targetId,
              email: cleanEmail,
              name: user.companyName || user.name || cleanEmail.split('@')[0],
              company_name: user.companyName || user.name || cleanEmail.split('@')[0],
              phone: user.phone || null,
              location: user.location || null,
            }
          ], { onConflict: 'id' });

        if (insertError) {
          return { success: false, error: insertError.message || "Failed to create supplier profile." };
        }

        const finalUser: SupplierUser = {
          ...user,
          id: targetId,
          email: cleanEmail,
        };

        if (typeof window !== 'undefined') {
          localStorage.setItem('kifaru_supplier_user', JSON.stringify(finalUser));
        }
        setSupplierUser(finalUser);
        return { success: true };
      } catch (err: any) {
        console.error("Failed to register supplier:", err);
        return { success: false, error: err?.message || "Failed to register supplier." };
      }
    },
    []
  );

  // ── Modal Controls ──
  const openSupplierLogin = useCallback(() => {
    setIsSupplierLoginOpen(true);
  }, []);

  const closeSupplierLogin = useCallback(() => {
    setIsSupplierLoginOpen(false);
  }, []);

  return (
    <SupplierAuthContext.Provider
      value={{
        supplierUser,
        isSupplierLoading,
        supplierLogin,
        supplierLogout,
        updateSupplierUser,
        registerSupplier,
        isSupplierLoginOpen,
        openSupplierLogin,
        closeSupplierLogin,
      }}
    >
      {children}
    </SupplierAuthContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────────
export function useSupplierAuth(): SupplierAuthContextType {
  const context = useContext(SupplierAuthContext);
  if (!context) {
    throw new Error(
      "useSupplierAuth must be used within a SupplierAuthProvider"
    );
  }
  return context;
}
