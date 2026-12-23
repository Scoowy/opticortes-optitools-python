import { useState } from "react";
import { costReal, halfPlankPvp } from "../../core/halfPlank";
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
		<div className="grid gap-5 md:grid-cols-2">
			<Panel title="Tablero entero">
				<NumberField id="cost" label="Costo" value={cost} onChange={setCost} unit="$" />
				<NumberField
					id="discount"
					label="Descuento"
					value={discount}
					onChange={setDiscount}
					unit="%"
					max={100}
				/>
				<NumberField
					id="real-cost"
					label="Costo real"
					value={formatMoney(real, 4)}
					readOnly
				/>
			</Panel>
			<Panel title="Medio tablero">
				<ResultDisplay label="PVP" value={formatMoney(pvp, 4)} />
			</Panel>
		</div>
	);
}
