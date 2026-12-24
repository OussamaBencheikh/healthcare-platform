import test from "node:test";
import assert from "node:assert/strict";
import { getSiteUrl } from "../lib/siteUrl.ts";

test("development can use the localhost fallback", () => {
  assert.equal(getSiteUrl("development", null), "http://localhost:3000");
});

test("production requires NEXT_PUBLIC_SITE_URL", () => {
  assert.throws(
    () => getSiteUrl("production", null),
    /NEXT_PUBLIC_SITE_URL is required/,
  );
});

test("production rejects an HTTP origin", () => {
  assert.throws(
    () => getSiteUrl("production", "http://localhost:3000"),
    /must use HTTPS/,
  );
});

test("production accepts a valid HTTPS origin", () => {
  assert.equal(
    getSiteUrl("production", "https://carelink.example/"),
    "https://carelink.example",
  );
});

test("configured URLs reject paths, credentials and malformed values", () => {
  assert.throws(
    () => getSiteUrl("development", "https://carelink.example/path"),
    /absolute HTTP or HTTPS origin/,
  );
  assert.throws(
    () => getSiteUrl("development", "ftp://carelink.example"),
    /absolute HTTP or HTTPS origin/,
  );
  assert.throws(
    () => getSiteUrl("development", "not a URL"),
    /absolute HTTP or HTTPS URL/,
  );
});
