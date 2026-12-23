import { useRef } from "react";
import { computeCutPlan } from "./cutPlan";
import { formatNumber } from "./format";
import { useElementSize } from "./useElementSize";

/** Space reserved around the plank for the dimension lines. */
const PAD = { left: 40, top: 12, right: 12, bottom: 40 };
const FALLBACK = { width: 420, height: 240 };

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
	const areaRef = useRef<HTMLDivElement>(null);
	// The drawing is computed for the real container size, so the plank uses
	// as much width and height as its aspect ratio allows.
	const area = useElementSize(areaRef, FALLBACK);
	const box = {
		width: Math.max(area.width - PAD.left - PAD.right, 1),
		height: Math.max(area.height - PAD.top - PAD.bottom, 1),
	};
	const plan = computeCutPlan(plankLarge, plankWidth, pieceLarge, pieceWidth, box);


	const plank = plan?.plank;
	const piece = plan?.piece ?? null;
	// Center the plank (with its dimension lines) inside the available area.
	const x0 = PAD.left + (box.width - (plank?.width ?? 0)) / 2;
	const y0 = PAD.top + (box.height - (plank?.height ?? 0)) / 2;
	const fontSize = 13;

	return (
		<figure className="flex h-full min-h-0 w-full flex-col">
			<div ref={areaRef} className="relative min-h-0 w-full flex-1">
				{plan && plank ? (
				<svg width={area.width} height={area.height} role="img" aria-label="Plano de corte" className="absolute inset-0 block">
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
							{piece.width > (plan?.rotated ? 96 : 48) && piece.height > 20 ? (
								<text
									x={x0 + piece.width / 2}
									y={y0 + piece.height / 2}
									textAnchor="middle"
									dominantBaseline="middle"
									fontSize={fontSize}
									fontWeight="600"
									fill="var(--color-on-brand)"
								>
									{plan.rotated ? "Pieza (girada)" : "Pieza"}
								</text>
							) : null}
						</g>
					) : null}

					{/* Dimension line: large (bottom) */}
					<line x1={x0} y1={y0 + plank.height + 12} x2={x0 + plank.width} y2={y0 + plank.height + 12} stroke="var(--color-muted)" strokeWidth="1" />
					<text x={x0 + plank.width / 2} y={y0 + plank.height + 30} textAnchor="middle" fontSize={fontSize} fill="var(--color-muted)">
						{formatNumber(plankLarge, 0)} cm
					</text>
					{/* Dimension line: width (left) */}
					<line x1={x0 - 12} y1={y0} x2={x0 - 12} y2={y0 + plank.height} stroke="var(--color-muted)" strokeWidth="1" />
					<text
						x={x0 - 20}
						y={y0 + plank.height / 2}
						textAnchor="middle"
						fontSize={fontSize}
						fill="var(--color-muted)"
						transform={`rotate(-90 ${x0 - 20} ${y0 + plank.height / 2})`}
					>
						{formatNumber(plankWidth, 0)} cm
					</text>
				</svg>
				) : (
					<div className="absolute inset-0 flex items-center justify-center rounded-xl border border-dashed border-line px-4 text-center text-sm text-muted">
						Ingresa el largo y ancho del tablero para ver el plano de corte.
					</div>
				)}
			</div>
			<figcaption className="mt-1 shrink-0 text-center text-sm text-muted">
				{!plan
					? ""
					: plan.fits
					? piece
						? `La pieza usa el ${formatNumber(plan.usedPercent, 1)} % del tablero.`
						: "Ingresa las medidas de la pieza para ubicarla en el tablero."
					: "La pieza es más grande que el tablero."}
			</figcaption>
		</figure>
	);
}
