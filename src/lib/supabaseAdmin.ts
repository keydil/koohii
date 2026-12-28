import { createClient, SupabaseClient } from "@supabase/supabase-js";

export const PAYMENT_PROOFS_BUCKET = "payment-proofs";

let cachedClient: SupabaseClient | null = null;

/**
 * Server-only Supabase Admin Client (Service Role Key).
 * Returns null safely when env vars are not configured yet so demo mode never crashes.
 */
export function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey || url.includes("YOUR_PROJECT_REF")) {
    return null;
  }

  if (!cachedClient) {
    cachedClient = createClient(url, serviceKey, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
      },
    });
  }

  return cachedClient;
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseAdmin() !== null;
}
