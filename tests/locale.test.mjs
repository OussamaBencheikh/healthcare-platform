import test from "node:test";
import assert from "node:assert/strict";
import { resolveLocale } from "../lib/useLocale.ts";
import { translations } from "../lib/translations.ts";

function collectKeys(value, prefix = "") {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) =>
      typeof item === "object" && item !== null
        ? collectKeys(item, `${prefix}[${index}]`)
        : [],
    );
  }

  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, nested]) => {
      const next = prefix ? `${prefix}.${key}` : key;
      return typeof nested === "object" && nested !== null
        ? collectKeys(nested, next)
        : [next];
    });
  }

  return [prefix];
}

test("locale resolves only supported values", () => {
  assert.equal(resolveLocale("fr"), "fr");
  assert.equal(resolveLocale("ar"), "ar");
  assert.equal(resolveLocale("de"), "fr");
  assert.equal(resolveLocale(null), "fr");
});

test("French and Arabic translations contain the same keys", () => {
  assert.deepEqual(
    collectKeys(translations.fr).sort(),
    collectKeys(translations.ar).sort(),
  );
});
