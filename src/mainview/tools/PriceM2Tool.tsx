import { useState } from "react";
import { squareMeters } from "../../core/geometry";
import { piecePvp, pricePerM2 } from "../../core/priceM2";
import { CutPlanDiagram } from "../components/CutPlanDiagram";
import { NumberField } from "../components/NumberField";
import { Panel } from "../components/Panel";
import { Stat } from "../components/Stat";
import { TotalsBar } from "../components/TotalsBar";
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
		<div className="flex h-full min-h-0 flex-col gap-4">
			<TotalsBar columns="grid-cols-[repeat(3,minmax(max-content,1fr))_minmax(max-content,1.5fr)]">
				<Stat id="plank-m2" label="Área tablero" value={`${formatNumber(plankM2, 4)} m²`} />
				<Stat id="plank-pm2" label="Precio por m²" value={formatMoney(plankPm2, 4)} />
				<Stat id="piece-m2" label="Área pieza" value={`${formatNumber(pieceM2, 4)} m²`} />
				<Stat id="piece-pvp" label="PVP pieza" value={formatMoney(pvp, 2)} highlight />
			</TotalsBar>
			<div className="grid min-h-0 flex-1 gap-4 min-[900px]:grid-cols-[auto_auto_minmax(0,1fr)]">
				<Panel title="Tablero entero">
					<NumberField id="plank-large" label="Largo" unit="cm" value={inputs.plankLarge} onChange={set("plankLarge")} />
					<NumberField id="plank-width" label="Ancho" unit="cm" value={inputs.plankWidth} onChange={set("plankWidth")} />
					<NumberField id="plank-pvp" label="PVP" unit="$" value={inputs.plankPvp} onChange={set("plankPvp")} />
				</Panel>
				<Panel title="Pieza">
					<NumberField id="piece-large" label="Largo" unit="cm" value={inputs.pieceLarge} onChange={set("pieceLarge")} />
					<NumberField id="piece-width" label="Ancho" unit="cm" value={inputs.pieceWidth} onChange={set("pieceWidth")} />
				</Panel>
				<Panel title="Plano de corte" grow>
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
