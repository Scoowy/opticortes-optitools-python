/** Price per m2 of a plank. Returns 0 when the area is 0. */
export function pricePerM2(plankM2: number, plankPvp: number): number {
	return plankM2 === 0 ? 0 : plankPvp / plankM2;
}

/** Selling price of a piece from its area and the plank price per m2. */
export function piecePvp(pieceM2: number, pricePerM2Value: number): number {
	return pieceM2 * pricePerM2Value;
}
