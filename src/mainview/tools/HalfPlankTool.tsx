import { useState } from "react";
import { costReal, halfPlankPvp } from "../../core/halfPlank";
import { HalfPlankDiagram } from "../components/HalfPlankDiagram";
import { NumberField } from "../components/NumberField";
import { Panel } from "../components/Panel";
import { ResultDisplay } from "../components/ResultDisplay";
import { formatMoney, toNumber } from "../components/format";

type Props = { initialCost?: string; initialDiscount?: string };

export function HalfPlankTool({ initialCost = "", initialDiscount = "" }: Props) {
	const [cost, setCost] = useState(initialCost);
	const [discount, setDiscount] = useState(initialDiscount);

	// Derived values: never stored in state, so they cannot drift.
	const real = costReal(toNumber(cost), Math.min(toNumber(discount), 100));
	const pvp = halfPlankPvp(real);

	return (
		<div className="grid gap-5 lg:grid-cols-2">
			{/* Result first on narrow windows so it is never below the fold. */}
			<div className="order-first lg:order-none lg:col-start-2 lg:row-start-2">
				<ResultDisplay label="PVP medio tablero" value={formatMoney(pvp, 4)} />
			</div>
			<div className="lg:row-span-2 lg:row-start-1">
				<Panel title="Tablero entero">
					<NumberField id="cost" label="Costo" value={cost} onChange={setCost} unit="$" />
					<NumberField id="discount" label="Descuento" value={discount} onChange={setDiscount} unit="%" max={100} />
					<NumberField id="real-cost" label="Costo real" value={formatMoney(real, 4)} readOnly />
				</Panel>
			</div>
			<div className="lg:col-start-2 lg:row-start-1">
				<Panel title="Medio tablero">
					<HalfPlankDiagram />
				</Panel>
			</div>
		</div>
	);
}
