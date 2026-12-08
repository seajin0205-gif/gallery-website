import assert from "node:assert/strict";
import test from "node:test";
import { databaseUrlIsConfigured } from "../lib/database-url.ts";

test("treats a missing, invalid, or placeholder database URL as not ready", () => {
  assert.equal(databaseUrlIsConfigured(undefined), false);
  assert.equal(databaseUrlIsConfigured("   "), false);
  assert.equal(databaseUrlIsConfigured("not a url"), false);
  assert.equal(
    databaseUrlIsConfigured("postgresql://USER:PASSWORD@HOST:5432/DATABASE"),
    false,
  );
});

test("accepts a URL whose host is not the placeholder", () => {
  assert.equal(
    databaseUrlIsConfigured("postgresql://USER:PASSWORD@db.example.com:5432/DATABASE"),
    true,
  );
});
