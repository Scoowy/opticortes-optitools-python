/** Fixed-decimal text for display only; calculations keep full precision. */
export function formatNumber(value: number, decimals: number): string {
	return value.toFixed(decimals);
}

export function formatMoney(value: number, decimals: number): string {
	return `$ ${formatNumber(value, decimals)}`;
}

/** Parses user-typed text. Empty, invalid or negative input counts as 0. */
export function toNumber(text: string): number {
	const value = Number(text);
	return Number.isFinite(value) && value > 0 ? value : 0;
}
