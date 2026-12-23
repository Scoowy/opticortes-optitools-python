/** Real cost after a percentage discount (0-100). */
export function costReal(cost: number, discountPercent: number): number {
	return cost - cost * (discountPercent / 100);
}

/** Selling price of half a plank: half of the real cost. */
export function halfPlankPvp(costRealValue: number): number {
	return costRealValue / 2;
}
