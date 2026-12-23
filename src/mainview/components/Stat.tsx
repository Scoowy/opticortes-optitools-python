type StatProps = { id: string; label: string; value: string; highlight?: boolean };

/** A calculated total. Not an input: it can never be edited. */
export function Stat({ id, label, value, highlight = false }: StatProps) {
	return (
		<dl
			data-testid={id}
			className={`flex flex-col justify-center whitespace-nowrap rounded-xl px-4 py-3 ${
				highlight ? "bg-brand text-on-brand shadow-md" : "border border-line bg-surface"
			}`}
		>
			<dt className={`text-[11px] font-semibold uppercase tracking-wider ${highlight ? "opacity-80" : "text-muted"}`}>
				{label}
			</dt>
			<dd className={`font-bold tabular-nums tracking-tight ${highlight ? "text-3xl" : "text-lg text-ink"}`}>{value}</dd>
		</dl>
	);
}
