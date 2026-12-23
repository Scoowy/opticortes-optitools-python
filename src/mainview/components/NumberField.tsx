type NumberFieldProps = {
	id: string;
	label: string;
	value: string;
	onChange?: (value: string) => void;
	readOnly?: boolean;
	unit?: string;
	max?: number;
};

export function NumberField({
	id,
	label,
	value,
	onChange,
	readOnly = false,
	unit,
	max,
}: NumberFieldProps) {
	return (
		<div className="flex flex-col gap-1">
			<label htmlFor={id} className="text-sm font-medium text-muted">
				{label}
			</label>
			<div className="flex items-center gap-2">
				{readOnly ? (
					<input
						id={id}
						type="text"
						value={value}
						readOnly
						tabIndex={-1}
						className="w-full rounded-lg border border-line bg-surface-alt px-3 py-2 text-lg font-semibold text-ink tabular-nums"
					/>
				) : (
					<input
						id={id}
						type="number"
						inputMode="decimal"
						min={0}
						max={max}
						step="any"
						value={value}
						onChange={(e) => onChange?.(e.target.value)}
						className="w-full rounded-lg border border-line bg-surface px-3 py-2 text-lg text-ink tabular-nums focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30"
					/>
				)}
				{unit ? <span className="w-8 text-sm text-muted">{unit}</span> : null}
			</div>
		</div>
	);
}
