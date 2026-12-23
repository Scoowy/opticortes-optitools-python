type NumberFieldProps = {
	id: string;
	label: string;
	value: string;
	onChange: (value: string) => void;
	unit?: string;
	max?: number;
};

/** Narrow on purpose: values never exceed ~8 digits. */
export function NumberField({ id, label, value, onChange, unit, max }: NumberFieldProps) {
	return (
		<div className="flex w-32 flex-col gap-1">
			<label htmlFor={id} className="text-[11px] font-semibold uppercase tracking-wide text-muted">
				{label}
				{unit ? <span className="font-normal normal-case"> ({unit})</span> : null}
			</label>
			<input
				id={id}
				type="number"
				inputMode="decimal"
				min={0}
				max={max}
				step="any"
				value={value}
				placeholder="0"
				onChange={(e) => onChange(e.target.value)}
				className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-base tabular-nums text-ink transition-colors placeholder:text-muted/50 hover:border-accent/60 focus:border-accent focus:outline-none focus:ring-4 focus:ring-brand/30"
			/>
		</div>
	);
}
