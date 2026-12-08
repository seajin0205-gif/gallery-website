import assert from "node:assert/strict";
import test from "node:test";
import { galleryFileExtension, galleryUploadError } from "../lib/gallery-upload.ts";

test("asks for a title, then a file, then an image", () => {
  assert.equal(galleryUploadError("  ", null), "Enter a title.");
  assert.equal(galleryUploadError("Coast", null), "Choose a photograph.");
  assert.equal(
    galleryUploadError("Coast", { type: "application/pdf" }),
    "Choose an image file.",
  );
  assert.equal(galleryUploadError("Coast", { type: "image/png" }), null);
  assert.equal(
    galleryUploadError("Coast", { type: "image/png", size: 5 * 1024 * 1024 }),
    "Choose an image under 4 MB.",
  );
});

test("keeps a short file extension and falls back from the mime type", () => {
  assert.equal(galleryFileExtension({ name: "coast.PNG", type: "image/png" }), "png");
  assert.equal(galleryFileExtension({ name: "coast", type: "image/webp" }), "webp");
  assert.equal(galleryFileExtension({ name: "coast", type: "image/gif" }), "gif");
  assert.equal(galleryFileExtension({ name: "coast", type: "image/jpeg" }), "jpg");
});
