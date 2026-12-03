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

// ── Types ──────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  companyName?: string | null;
  country?: string | null;
  address?: string | null;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  logout: () => void;
  // Modal controls
  openAuthModal: (redirectUrl?: string) => void;
  openLoginModal: (redirectUrl?: string) => void;
  closeAuthModal: () => void;
  isAuthModalOpen: boolean;
  authRedirectUrl: string | null;
  // Legacy modal aliases
  isLoginModalOpen: boolean;
  isSignupModalOpen: boolean;
  closeAuthModals: () => void;
  openSignupModal: () => void;
  login: (email: string, password?: string) => Promise<any>;
  signup: (data: any) => Promise<any>;
  // OTP Flow
  checkUserExists: (email: string) => Promise<boolean>;
  requestOTP: (email: string, userData?: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  verifyOTP: (email: string, code: string) => Promise<{ success: boolean; error?: string }>;
  refreshProfile: () => Promise<void>;
}

// ── Context ────────────────────────────────────────
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authRedirectUrl, setAuthRedirectUrl] = useState<string | null>(null);
  
  // Store temporary user data during registration flow
  const [tempUserData, setTempUserData] = useState<Record<string, Partial<User>>>({});

  // Hydrate session from Supabase
  useEffect(() => {
    let mounted = true;

    const fetchProfile = async (userId: string, email: string, userMeta?: any, existingBuyerData?: any) => {
      const metaName = userMeta?.full_name || userMeta?.name || userMeta?.user_name;
      
      let buyerRecord = existingBuyerData;
      if (!buyerRecord) {
        const { data } = await supabase
          .from('buyers')
          .select('*')
          .eq('id', userId)
          .maybeSingle();
        buyerRecord = data;
      }
        
      if (!mounted) return;

      const resolvedName = buyerRecord?.name || metaName || (email ? email.split("@")[0] : "Kim Sako");

      if (buyerRecord) {
        setUser({
          id: buyerRecord.id,
          name: resolvedName,
          email: buyerRecord.email || email,
          phone: buyerRecord.phone || userMeta?.phone,
          country: buyerRecord.country || userMeta?.country,
          companyName: buyerRecord.company_name,
          address: buyerRecord.address,
        });
      } else {
        setUser({
          id: userId,
          name: resolvedName,
          email: email,
          phone: userMeta?.phone,
        });
      }

      if (typeof window !== "undefined") {
        if (email) localStorage.setItem("kifaru_buyer_email", email.toLowerCase());
        if (resolvedName) localStorage.setItem("kifaru_buyer_name", resolvedName);
      }

      setIsLoading(false);
    };

    const handleSession = async (session: any) => {
      if (!mounted) return;
      if (!session?.user) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const userId = session.user.id;
      const email = (session.user.email || '').trim().toLowerCase();
      const userMeta = session.user.user_metadata;

      // 1. If explicitly a supplier session, never hydrate as a buyer
      if (userMeta?.role === 'supplier') {
        setUser(null);
        setIsLoading(false);
        return;
      }

      // 2. Check both buyers and suppliers tables by UUID / email
      const [buyerRes, supplierByIdRes, roleStatus] = await Promise.all([
        supabase.from('buyers').select('*').eq('id', userId).maybeSingle(),
        supabase.from('suppliers').select('id').eq('id', userId).maybeSingle(),
        checkEmailRole(supabase, email),
      ]);

      // Pure supplier session without a buyer record must never access buyer state
      if ((supplierByIdRes.data || roleStatus.isSupplier) && !buyerRes.data) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      if (buyerRes.data) {
        // Confirmed buyer profile exists!
        fetchProfile(userId, email, userMeta, buyerRes.data);
        return;
      }

      // 3. Default: User logged in via buyer flow (e.g. OTP)
      fetchProfile(userId, email, userMeta);
    };

    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSession(session);
    });

    // Listen for auth changes (login, logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        handleSession(session);
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // ── OTP Logic ──
  const checkUserExists = useCallback(async (email: string): Promise<boolean> => {
    const cleanEmail = email.trim().toLowerCase();
    const { isBuyer, isSupplier } = await checkEmailRole(supabase, cleanEmail);

    // Strictly block seller-registered emails from opening or using a buyer account
    if (isSupplier && !isBuyer) {
      throw new Error(
        "This email is registered as a seller account. Seller emails cannot be used for buyer accounts. Please use a different email or Supplier Login."
      );
    }

    return isBuyer;
  }, []);

  const requestOTP = useCallback(
    async (email: string, userData?: Partial<User>): Promise<{ success: boolean; error?: string }> => {
      try {
        const cleanEmail = email.trim().toLowerCase();
        const { isBuyer, isSupplier } = await checkEmailRole(supabase, cleanEmail);

        if (isSupplier && !isBuyer) {
          return {
            success: false,
            error: "This email is registered as a seller account and cannot be used to open or access a buyer account.",
          };
        }

        if (userData) {
          // Store new user data temporarily to insert after verification
          setTempUserData(prev => ({ ...prev, [cleanEmail]: userData }));
        }

        const { error } = await supabase.auth.signInWithOtp({
          email: cleanEmail,
        });

        if (error) {
          return { success: false, error: error.message };
        }

        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || "An unexpected error occurred." };
      }
    },
    []
  );

  const verifyOTP = useCallback(
    async (email: string, code: string): Promise<{ success: boolean; error?: string }> => {
      try {
        const normalizedEmail = email.trim().toLowerCase();
        const preCheck = await checkEmailRole(supabase, normalizedEmail);

        if (preCheck.isSupplier && !preCheck.isBuyer) {
          return {
            success: false,
            error: "This email is registered as a seller account and cannot be used as a buyer account.",
          };
        }
        
        const { data: authData, error: authError } = await supabase.auth.verifyOtp({
          email: normalizedEmail,
          token: code,
          type: 'email',
        });

        if (authError || !authData.user) {
          return { success: false, error: authError?.message || "Invalid or expired verification code." };
        }

        // Successfully verified. Let's ensure they are NOT a pure supplier and ensure they are in `buyers`.
        const userId = authData.user.id;
        const userMeta = authData.user.user_metadata;

        const [{ data: existingBuyer }, { data: existingSupplier }] = await Promise.all([
          supabase.from('buyers').select('*').eq('id', userId).maybeSingle(),
          supabase.from('suppliers').select('id').eq('id', userId).maybeSingle(),
        ]);

        if ((existingSupplier || userMeta?.role === 'supplier') && !existingBuyer) {
          await supabase.auth.signOut();
          setUser(null);
          return {
            success: false,
            error: "This email is registered as a seller account and cannot be used as a buyer account.",
          };
        }

        let finalUser: User;

        if (!existingBuyer) {
          // It's a new user! Insert their temporarily stored data into the buyers table
          const newUserData = tempUserData[normalizedEmail] || {};
          
          const newBuyerProfile = {
            id: userId,
            email: normalizedEmail,
            name: newUserData.name || normalizedEmail.split("@")[0],
            phone: newUserData.phone || null,
            country: newUserData.country || null,
          };

          const { error: insertError } = await supabase
            .from('buyers')
            .upsert([newBuyerProfile], { onConflict: 'id' });

          if (insertError) {
            console.error("Error creating buyer profile:", insertError);
            return { success: false, error: "DB Error: " + (insertError.message || JSON.stringify(insertError)) };
          }

          finalUser = newBuyerProfile;
          
          // Cleanup temp data
          setTempUserData(prev => { 
            const next = {...prev}; 
            delete next[normalizedEmail]; 
            return next; 
          });
        } else {
          // Existing user
          finalUser = {
            id: existingBuyer.id,
            name: existingBuyer.name || normalizedEmail.split("@")[0],
            email: existingBuyer.email,
            phone: existingBuyer.phone,
            country: existingBuyer.country,
            companyName: existingBuyer.company_name,
            address: existingBuyer.address,
          };
        }

        setUser(finalUser);
        return { success: true };
      } catch (err: any) {
        return { success: false, error: err.message || "An unexpected error occurred." };
      }
    },
    [tempUserData]
  );

  // ── Logout ──
  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
  }, []);

  // ── Refresh Profile ──
  const refreshProfile = useCallback(async () => {
    if (!user) return;
    const { data } = await supabase.from('buyers').select('*').eq('id', user.id).single();
    if (data) {
      setUser((prev) => prev ? {
        ...prev,
        name: data.name || prev.email.split("@")[0],
        phone: data.phone,
        country: data.country,
        companyName: data.company_name,
        address: data.address,
      } : null);
    }
  }, [user]);

  // ── Modal Controls ──
  const openAuthModal = useCallback((redirectUrl?: string) => {
    if (redirectUrl) setAuthRedirectUrl(redirectUrl);
    setIsAuthModalOpen(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setIsAuthModalOpen(false);
    setTimeout(() => setAuthRedirectUrl(null), 300); // clear after animation
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        logout,
        openAuthModal,
        openLoginModal: openAuthModal,
        closeAuthModal,
        isAuthModalOpen,
        authRedirectUrl,
        isLoginModalOpen: isAuthModalOpen,
        isSignupModalOpen: isAuthModalOpen,
        closeAuthModals: closeAuthModal,
        openSignupModal: () => openAuthModal(),
        login: async () => ({ success: true }),
        signup: async () => ({ success: true }),
        checkUserExists,
        requestOTP,
        verifyOTP,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ───────────────────────────────────────────
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
