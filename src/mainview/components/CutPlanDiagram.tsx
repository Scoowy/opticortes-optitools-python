import { computeCutPlan } from "./cutPlan";
import { formatNumber } from "./format";

const BOX = { width: 360, height: 190 };
const PAD = { left: 34, top: 14, right: 12, bottom: 34 };
const VIEW = {
	width: BOX.width + PAD.left + PAD.right,
	height: BOX.height + PAD.top + PAD.bottom,
};

type Props = {
	plankLarge: number;
	plankWidth: number;
	pieceLarge: number;
	pieceWidth: number;
};

function WoodDefs() {
	return (
		<defs>
			<pattern id="grain" width="14" height="6" patternUnits="userSpaceOnUse">
				<path d="M0 3 Q 3.5 0.5 7 3 T 14 3" fill="none" stroke="var(--color-wood-grain)" strokeWidth="0.7" />
			</pattern>
		</defs>
	);
}

export function CutPlanDiagram({ plankLarge, plankWidth, pieceLarge, pieceWidth }: Props) {
	const plan = computeCutPlan(plankLarge, plankWidth, pieceLarge, pieceWidth, BOX);

	if (!plan) {
		return (
			<div className="flex h-full min-h-32 w-full items-center justify-center rounded-xl border border-dashed border-line text-sm text-muted">
				Ingresa el largo y ancho del tablero para ver el plano de corte.
			</div>
		);
	}

	const { plank, piece } = plan;
	const x0 = PAD.left;
	const y0 = PAD.top;

	return (
		<figure className="flex h-full min-h-0 w-full flex-col">
			<svg viewBox={`0 0 ${VIEW.width} ${VIEW.height}`} role="img" aria-label="Plano de corte" className="min-h-0 w-full flex-1">
				<WoodDefs />
				<rect x={x0} y={y0} width={plank.width} height={plank.height} rx="4" fill="var(--color-wood)" />
				<rect x={x0} y={y0} width={plank.width} height={plank.height} rx="4" fill="url(#grain)" />
				<rect x={x0} y={y0} width={plank.width} height={plank.height} rx="4" fill="none" stroke="var(--color-wood-edge)" strokeWidth="1.5" />

				{piece ? (
					<g>
						<rect
							x={x0}
							y={y0}
							width={piece.width}
							height={piece.height}
							rx="2"
							fill="var(--color-brand)"
							fillOpacity="0.88"
							stroke="var(--color-brand-dark)"
							strokeWidth="1.5"
							strokeDasharray="5 3"
						/>
						<text
							x={x0 + piece.width / 2}
							y={y0 + piece.height / 2}
							textAnchor="middle"
							dominantBaseline="middle"
							fontSize="12"
							fontWeight="600"
							fill="var(--color-on-brand)"
						>
							{plan.rotated ? "Pieza (girada)" : "Pieza"}
						</text>
					</g>
				) : null}

				{/* Dimension line: large (bottom) */}
				<line x1={x0} y1={y0 + plank.height + 12} x2={x0 + plank.width} y2={y0 + plank.height + 12} stroke="var(--color-muted)" strokeWidth="1" />
				<text x={x0 + plank.width / 2} y={y0 + plank.height + 27} textAnchor="middle" fontSize="12" fill="var(--color-muted)">
					{formatNumber(plankLarge, 0)} cm
				</text>
				{/* Dimension line: width (left) */}
				<line x1={x0 - 12} y1={y0} x2={x0 - 12} y2={y0 + plank.height} stroke="var(--color-muted)" strokeWidth="1" />
				<text
					x={x0 - 18}
					y={y0 + plank.height / 2}
					textAnchor="middle"
					fontSize="12"
					fill="var(--color-muted)"
					transform={`rotate(-90 ${x0 - 18} ${y0 + plank.height / 2})`}
				>
					{formatNumber(plankWidth, 0)} cm
				</text>
			</svg>
			<figcaption className="mt-1 shrink-0 text-center text-sm text-muted">
				{plan.fits
					? piece
						? `La pieza usa el ${formatNumber(plan.usedPercent, 1)} % del tablero.`
						: "Ingresa las medidas de la pieza para ubicarla en el tablero."
					: "La pieza es más grande que el tablero."}
			</figcaption>
		</figure>
	);
}
