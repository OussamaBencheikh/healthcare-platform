import test from "node:test";
import assert from "node:assert/strict";
import { classifyAuthInput } from "../lib/authValidation.ts";

test("validates missing required text", () => {
  assert.equal(
    classifyAuthInput({
      type: "text",
      validity: { valueMissing: true },
      checkValidity: () => false,
    }),
    "requiredFields",
  );
});

test("validates invalid email without confusing it with a missing field", () => {
  assert.equal(
    classifyAuthInput({
      type: "email",
      validity: { valueMissing: false },
      checkValidity: () => false,
    }),
    "invalidEmail",
  );
});

test("accepts valid input", () => {
  assert.equal(
    classifyAuthInput({
      type: "email",
      validity: { valueMissing: false },
      checkValidity: () => true,
    }),
    null,
  );
});
