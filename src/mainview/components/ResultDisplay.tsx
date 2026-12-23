export function ResultDisplay({ label, value }: { label: string; value: string }) {
	return (
		<div className="rounded-2xl bg-brand px-6 py-5 text-on-brand shadow-lg">
			<div className="text-xs font-semibold uppercase tracking-wider opacity-80">{label}</div>
			<div className="mt-1 text-5xl font-bold tabular-nums tracking-tight">{value}</div>
		</div>
	);
}
