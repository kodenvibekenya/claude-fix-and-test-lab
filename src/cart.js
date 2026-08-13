export function lineTotal(unitPriceCents, quantity) {
  if (!Number.isInteger(unitPriceCents) || unitPriceCents < 0) {
    throw new TypeError("unitPriceCents must be a non-negative integer");
  }

  if (!Number.isInteger(quantity) || quantity < 0) {
    throw new TypeError("quantity must be a non-negative integer");
  }

  // Intentional practice bug.
  return unitPriceCents;
}
