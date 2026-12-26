import { test } from "node:test";
import assert from "node:assert/strict";
import en from "./locales/en.ts";
import de from "./locales/de.ts";

// Flatten a nested locale object into dotted keys -> string values, e.g.
// { hud: { wave: "Wave {{wave}}" } } -> { "hud.wave": "Wave {{wave}}" }.
function flatten(obj: unknown, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof obj === "string") {
    out[prefix] = obj;
    return out;
  }
  if (obj !== null && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      const key = prefix ? `${prefix}.${k}` : k;
      Object.assign(out, flatten(v, key));
    }
  }
  return out;
}

// Extract {{token}} interpolation names from a translation string, sorted.
function tokens(s: string): string[] {
  return (s.match(/\{\{(\w+)\}\}/g) ?? []).map((m) => m.slice(2, -2)).sort();
}

const enFlat = flatten(en);
const deFlat = flatten(de);

test("en and de expose the exact same key sets (no missing/extra keys)", () => {
  const enKeys = Object.keys(enFlat).sort();
  const deKeys = Object.keys(deFlat).sort();
  assert.deepEqual(deKeys, enKeys);
});

test("every key has identical {{token}} placeholders in en and de", () => {
  for (const key of Object.keys(enFlat)) {
    assert.deepEqual(
      tokens(deFlat[key]),
      tokens(enFlat[key]),
      `interpolation mismatch for "${key}"`,
    );
  }
});

test("no translation value is an empty string", () => {
  for (const [locale, flat] of [
    ["en", enFlat],
    ["de", deFlat],
  ] as const) {
    for (const [key, val] of Object.entries(flat)) {
      assert.ok(val.length > 0, `${locale}.${key} is empty`);
    }
  }
});

test("both locales define a non-trivial set of keys", () => {
  assert.ok(Object.keys(enFlat).length > 50, "expected at least 50 keys in en");
  assert.equal(Object.keys(deFlat).length, Object.keys(enFlat).length);
});