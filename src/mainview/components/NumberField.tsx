type NumberFieldProps = {
	id: string;
	label: string;
	value: string;
	onChange?: (value: string) => void;
	readOnly?: boolean;
	unit?: string;
	max?: number;
};

const BASE =
	"w-full rounded-lg border px-3 py-2 text-lg tabular-nums transition-colors";

export function NumberField({ id, label, value, onChange, readOnly = false, unit, max }: NumberFieldProps) {
	return (
		<div className="flex flex-col gap-1">
			<label htmlFor={id} className="text-xs font-semibold uppercase tracking-wide text-muted">
				{label}
			</label>
			<div className="relative">
				{readOnly ? (
					<input
						id={id}
						type="text"
						value={value}
						readOnly
						tabIndex={-1}
						className={`${BASE} border-transparent bg-surface-alt pr-12 font-semibold text-ink`}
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
						placeholder="0"
						onChange={(e) => onChange?.(e.target.value)}
						className={`${BASE} border-line bg-surface pr-12 text-ink placeholder:text-muted/50 hover:border-brand/60 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/25`}
					/>
				)}
				{unit ? (
					<span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-muted">
						{unit}
					</span>
				) : null}
			</div>
		</div>
	);
}
