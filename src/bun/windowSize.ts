export type Size = { width: number; height: number };

/** Smallest window the layout is designed for (all totals visible without scrolling). */
export const MIN_WINDOW_SIZE: Size = { width: 960, height: 640 };

/** Returns the size to restore when `size` is below `min`, or null if it is fine. */
export function clampToMin(size: Size, min: Size): Size | null {
	if (size.width >= min.width && size.height >= min.height) return null;
	return {
		width: Math.max(size.width, min.width),
		height: Math.max(size.height, min.height),
	};
}
