import { test } from "node:test";
import assert from "node:assert/strict";
import { rollAffix, variantShare } from "../data/elements.ts";

const roll = (el: "default" | "fire", wave: number) =>
  Array.from({ length: 4000 }, (_, i) => rollAffix(el, 42, el, wave, i)?.element);
const share = (wave: number) => roll("fire", wave).filter(Boolean).length / 4000;

test("share per wave", () => {
  assert.equal(variantShare(2), 0);
  assert.equal(variantShare(3), 0.2);
  assert.equal(variantShare(20), 0.5);
  assert.equal(share(2), 0);
  for (const w of [3, 6, 12]) assert.ok(Math.abs(share(w) - variantShare(w)) < 0.03);
});

test("same seed gives the same result", () => {
  assert.deepEqual(roll("fire", 8), roll("fire", 8));
});

test("default world has no variants", () => {
  assert.ok(roll("default", 20).every((e) => e === undefined));
});
