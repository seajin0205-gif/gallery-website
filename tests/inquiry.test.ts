import assert from "node:assert/strict";
import test from "node:test";
import { readInquiryRequest } from "../lib/inquiry.ts";

const valid = {
  type: "acquisition",
  name: "Ada",
  email: "ada@example.com",
  message: "A short note.",
};

function post(body: BodyInit, json = true) {
  return new Request("http://localhost/api/inquiries", {
    method: "POST",
    body,
    headers: json ? { "content-type": "application/json" } : undefined,
  });
}

test("rejects a body that is not JSON", async () => {
  const result = await readInquiryRequest(post("not-json"));
  assert.equal(result.ok, false);
  if (result.ok) return;
  assert.deepEqual(result.failure, {
    status: 400,
    body: { error: "Invalid JSON." },
  });
});

test("returns the first message for each invalid field", async () => {
  const omitted = await readInquiryRequest(post(JSON.stringify({})));
  assert.equal(omitted.ok, false);
  if (omitted.ok) return;
  assert.equal(omitted.failure.status, 400);
  assert.equal(omitted.failure.body.error, "Please check the highlighted fields.");
  assert.equal(omitted.failure.body.fields?.type, "Choose an inquiry type.");
  assert.equal(
    omitted.failure.body.fields?.name,
    "Invalid input: expected string, received undefined",
  );
  assert.equal(omitted.failure.body.fields?.email, "Enter a valid email address.");
  assert.equal(
    omitted.failure.body.fields?.message,
    "Invalid input: expected string, received undefined",
  );

  const blank = await readInquiryRequest(
    post(JSON.stringify({ type: "general", name: "  ", email: "not-an-email", message: "   " })),
  );
  assert.equal(blank.ok, false);
  if (blank.ok) return;
  assert.equal(blank.failure.body.fields?.name, "Please enter your name.");
  assert.equal(blank.failure.body.fields?.email, "Enter a valid email address.");
  assert.equal(blank.failure.body.fields?.message, "Please write at least a short note.");
});

test("accepts a complete inquiry and trims the text fields", async () => {
  const result = await readInquiryRequest(
    post(
      JSON.stringify({
        ...valid,
        name: "  Ada  ",
        message: "  A short note.  ",
      }),
    ),
  );
  assert.equal(result.ok, true);
  if (!result.ok) return;
  assert.equal(result.data.name, "Ada");
  assert.equal(result.data.message, "A short note.");
  assert.equal(result.data.email, "ada@example.com");
  assert.equal(result.data.type, "acquisition");
});

test("rejects a name or message outside its length", async () => {
  const longName = await readInquiryRequest(
    post(JSON.stringify({ ...valid, name: "A".repeat(81) })),
  );
  assert.equal(longName.ok, false);
  if (!longName.ok) {
    assert.equal(longName.failure.body.fields?.name, "Name must be 80 characters or fewer.");
  }

  const shortNote = await readInquiryRequest(
    post(JSON.stringify({ ...valid, message: "Too short" })),
  );
  assert.equal(shortNote.ok, false);
  if (!shortNote.ok) {
    assert.equal(shortNote.failure.body.fields?.message, "Please write at least a short note.");
  }
});
