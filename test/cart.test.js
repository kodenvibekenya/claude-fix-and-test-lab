import test from "node:test";
import assert from "node:assert/strict";
import { lineTotal } from "../src/cart.js";

test("calculates a single item", () => {
  assert.equal(lineTotal(500, 1), 500);
});

test("multiplies price by quantity", () => {
  assert.equal(lineTotal(500, 3), 1500);
});

test("rejects invalid integer inputs", () => {
  assert.throws(() => lineTotal(-1, 2), /unitPriceCents/);
  assert.throws(() => lineTotal(100, 1.5), /quantity/);
});
