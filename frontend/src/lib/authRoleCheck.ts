import type { SupabaseClient } from "@supabase/supabase-js";

export interface EmailRoleStatus {
  isBuyer: boolean;
  isSupplier: boolean;
}

/**
 * Checks whether an email address belongs to an existing buyer or supplier account.
 * Combines the `check_email_exists` RPC with direct table lookups so role isolation
 * holds even if one check fails or falls back.
 */
export async function checkEmailRole(
  client: SupabaseClient,
  email: string
): Promise<EmailRoleStatus> {
  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail) {
    return { isBuyer: false, isSupplier: false };
  }

  let isBuyer = false;
  let isSupplier = false;

  const { data: rpcData, error: rpcError } = await client.rpc(
    "check_email_exists",
    { p_email: cleanEmail }
  );

  if (!rpcError && rpcData) {
    isBuyer = Boolean(rpcData.is_buyer);
    isSupplier = Boolean(rpcData.is_supplier);
  }

  // Always cross-check direct tables to catch any edge cases if RPC is unavailable or stale
  const [buyerRes, supplierRes] = await Promise.all([
    client.from("buyers").select("id").ilike("email", cleanEmail).maybeSingle(),
    client.from("suppliers").select("id").ilike("email", cleanEmail).maybeSingle(),
  ]);

  if (buyerRes.data) isBuyer = true;
  if (supplierRes.data) isSupplier = true;

  return { isBuyer, isSupplier };
}
