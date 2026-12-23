export type Box = { width: number; height: number };
export type Rect = { width: number; height: number };

export type CutPlan = {
	plank: Rect;
	/** Piece drawn at the same scale as the plank; null when it cannot be drawn. */
	piece: Rect | null;
	fits: boolean;
	rotated: boolean;
	/** Piece area as a percentage of the plank area. */
	usedPercent: number;
};

/**
 * Scales a plank (cm) to fit a drawing box and places the piece (cm) on it at
 * the same scale. Large is horizontal. The piece is rotated 90 degrees when it
 * only fits that way.
 */
export function computeCutPlan(
	plankLarge: number,
	plankWidth: number,
	pieceLarge: number,
	pieceWidth: number,
	box: Box,
): CutPlan | null {
	if (plankLarge <= 0 || plankWidth <= 0) return null;

	const scale = Math.min(box.width / plankLarge, box.height / plankWidth);
	const plank = { width: plankLarge * scale, height: plankWidth * scale };

	if (pieceLarge <= 0 || pieceWidth <= 0) {
		return { plank, piece: null, fits: true, rotated: false, usedPercent: 0 };
	}

	const usedPercent = ((pieceLarge * pieceWidth) / (plankLarge * plankWidth)) * 100;
	const straight = pieceLarge <= plankLarge && pieceWidth <= plankWidth;
	const turned = pieceWidth <= plankLarge && pieceLarge <= plankWidth;

	if (!straight && !turned) {
		return { plank, piece: null, fits: false, rotated: false, usedPercent };
	}
	const rotated = !straight;
	const [w, h] = rotated ? [pieceWidth, pieceLarge] : [pieceLarge, pieceWidth];
	return {
		plank,
		piece: { width: w * scale, height: h * scale },
		fits: true,
		rotated,
		usedPercent,
	};
}
