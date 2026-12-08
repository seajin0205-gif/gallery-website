import { databaseUrlIsConfigured } from "@/lib/database-url";
import { emailIsConfigured } from "@/lib/email-config";
import { supabaseIsConfigured } from "@/lib/supabase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const database = databaseUrlIsConfigured();
  const storage = supabaseIsConfigured();
  const email = emailIsConfigured();
  return Response.json({
    ready: database && storage && email,
    database,
    storage,
    email,
  });
}
