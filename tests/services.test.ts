import assert from "node:assert/strict";
import test from "node:test";
import { emailIsConfigured } from "../lib/email-config.ts";
import { supabaseIsConfigured } from "../lib/supabase.ts";

test("treats a missing or placeholder Resend key as not ready", () => {
  assert.equal(emailIsConfigured(undefined), false);
  assert.equal(emailIsConfigured("   "), false);
  assert.equal(emailIsConfigured("re_xxxxxxxx"), false);
  assert.equal(emailIsConfigured("re_live_key"), true);
});

test("treats a missing or placeholder Supabase project as not ready", () => {
  assert.equal(supabaseIsConfigured(undefined, undefined), false);
  assert.equal(
    supabaseIsConfigured("https://YOUR_PROJECT.supabase.co", "your-anon-key"),
    false,
  );
  assert.equal(
    supabaseIsConfigured("https://example.supabase.co", "service-role-key"),
    true,
  );
});
