import { useState } from "react";
import { costReal, halfPlankPvp } from "../../core/halfPlank";
import { HalfPlankDiagram } from "../components/HalfPlankDiagram";
import { NumberField } from "../components/NumberField";
import { Panel } from "../components/Panel";
import { Stat } from "../components/Stat";
import { TotalsBar } from "../components/TotalsBar";
import { formatMoney, toNumber } from "../components/format";

type Props = { initialCost?: string; initialDiscount?: string };

export function HalfPlankTool({ initialCost = "", initialDiscount = "" }: Props) {
	const [cost, setCost] = useState(initialCost);
	const [discount, setDiscount] = useState(initialDiscount);

	// Derived values: never stored in state, so they cannot drift.
	const real = costReal(toNumber(cost), Math.min(toNumber(discount), 100));
	const pvp = halfPlankPvp(real);

	return (
		<div className="flex h-full min-h-0 flex-col gap-4">
			<TotalsBar columns="grid-cols-[minmax(max-content,1fr)_minmax(max-content,1.5fr)]">
				<Stat id="real-cost" label="Costo real" value={formatMoney(real, 4)} />
				<Stat id="half-pvp" label="PVP medio tablero" value={formatMoney(pvp, 4)} highlight />
			</TotalsBar>
			<div className="grid min-h-0 flex-1 gap-4 min-[900px]:grid-cols-[auto_minmax(0,1fr)]">
				<Panel title="Tablero entero">
					<NumberField id="cost" label="Costo" unit="$" value={cost} onChange={setCost} />
					<NumberField id="discount" label="Descuento" unit="%" value={discount} onChange={setDiscount} max={100} />
				</Panel>
				<Panel title="Medio tablero" grow>
					<HalfPlankDiagram />
				</Panel>
			</div>
		</div>
	);
}
