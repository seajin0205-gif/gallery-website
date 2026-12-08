import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const PLACEHOLDER_URL = "YOUR_PROJECT";
const PLACEHOLDER_KEY = "your-anon-key";

export function supabaseIsConfigured(
  url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL,
  key = process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
) {
  const projectUrl = url?.trim() ?? "";
  const projectKey = key?.trim() ?? "";
  if (!projectUrl || !projectKey) return false;
  if (projectUrl.includes(PLACEHOLDER_URL) || projectKey === PLACEHOLDER_KEY) {
    return false;
  }
  try {
    const host = new URL(projectUrl).hostname;
    return host.endsWith(".supabase.co") || host.endsWith(".supabase.com");
  } catch {
    return false;
  }
}

let client: SupabaseClient | undefined;

/** Server client. Prefers the service role key so it is never shipped to the browser. */
export function getSupabase() {
  const url = (
    process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  )?.trim();
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim();
  if (!url || !key || !supabaseIsConfigured(url, key)) {
    throw new Error("Supabase is not configured");
  }
  if (!client) {
    client = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}
