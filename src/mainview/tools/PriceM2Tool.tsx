import { useState } from "react";
import { squareMeters } from "../../core/geometry";
import { piecePvp, pricePerM2 } from "../../core/priceM2";
import { CutPlanDiagram } from "../components/CutPlanDiagram";
import { NumberField } from "../components/NumberField";
import { Panel } from "../components/Panel";
import { ResultDisplay } from "../components/ResultDisplay";
import { formatMoney, formatNumber, toNumber } from "../components/format";

type Inputs = {
	plankLarge: string;
	plankWidth: string;
	plankPvp: string;
	pieceLarge: string;
	pieceWidth: string;
};

const EMPTY: Inputs = {
	plankLarge: "",
	plankWidth: "",
	plankPvp: "",
	pieceLarge: "",
	pieceWidth: "",
};

export function PriceM2Tool({ initial }: { initial?: Partial<Inputs> }) {
	const [inputs, setInputs] = useState<Inputs>({ ...EMPTY, ...initial });
	const set = (key: keyof Inputs) => (value: string) =>
		setInputs((prev) => ({ ...prev, [key]: value }));

	// Derived values: never stored in state, so they cannot drift.
	const plankM2 = squareMeters(toNumber(inputs.plankLarge), toNumber(inputs.plankWidth));
	const plankPm2 = pricePerM2(plankM2, toNumber(inputs.plankPvp));
	const pieceM2 = squareMeters(toNumber(inputs.pieceLarge), toNumber(inputs.pieceWidth));
	const pvp = piecePvp(pieceM2, plankPm2);

	return (
		<div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
			{/* Result first on narrow windows so it is never below the fold. */}
			<div className="order-first xl:order-none xl:col-start-2 xl:row-start-2">
				<ResultDisplay label="PVP de la pieza" value={formatMoney(pvp, 2)} />
			</div>
			<div className="grid gap-5 sm:grid-cols-2 xl:row-span-2 xl:row-start-1 xl:grid-cols-1 2xl:grid-cols-2">
				<Panel title="Tablero entero">
					<NumberField id="plank-large" label="Largo" unit="cm" value={inputs.plankLarge} onChange={set("plankLarge")} />
					<NumberField id="plank-width" label="Ancho" unit="cm" value={inputs.plankWidth} onChange={set("plankWidth")} />
					<NumberField id="plank-pvp" label="PVP" unit="$" value={inputs.plankPvp} onChange={set("plankPvp")} />
					<NumberField id="plank-m2" label="Área" unit="m²" value={formatNumber(plankM2, 4)} readOnly />
					<NumberField id="plank-pm2" label="Precio por m²" value={formatMoney(plankPm2, 4)} readOnly />
				</Panel>
				<Panel title="Pieza">
					<NumberField id="piece-large" label="Largo" unit="cm" value={inputs.pieceLarge} onChange={set("pieceLarge")} />
					<NumberField id="piece-width" label="Ancho" unit="cm" value={inputs.pieceWidth} onChange={set("pieceWidth")} />
					<NumberField id="piece-m2" label="Área" unit="m²" value={formatNumber(pieceM2, 4)} readOnly />
				</Panel>
			</div>
			<div className="xl:col-start-2 xl:row-start-1">
				<Panel title="Plano de corte">
					<CutPlanDiagram
						plankLarge={toNumber(inputs.plankLarge)}
						plankWidth={toNumber(inputs.plankWidth)}
						pieceLarge={toNumber(inputs.pieceLarge)}
						pieceWidth={toNumber(inputs.pieceWidth)}
					/>
				</Panel>
			</div>
		</div>
	);
}
