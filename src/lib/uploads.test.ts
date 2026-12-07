import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_UPLOAD_BYTES, uploadError } from "./uploads";

test("uploadError", () => {
  assert.equal(uploadError({ name: "cv.PDF", size: 1000 }), null);
  assert.equal(uploadError({ name: "cv.docx", size: MAX_UPLOAD_BYTES }), null);
  assert.match(uploadError({ name: "cv.pdf", size: 0 })!, /לא נבחר/);
  assert.match(uploadError({ name: "cv.pdf", size: MAX_UPLOAD_BYTES + 1 })!, /10MB/);
  assert.match(uploadError({ name: "cv.exe", size: 1000 })!, /לא נתמך/);
  assert.match(uploadError({ name: "cv", size: 1000 })!, /לא נתמך/);
});
