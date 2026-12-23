export function ResultDisplay({ label, value }: { label: string; value: string }) {
	return (
		<div className="rounded-xl bg-brand px-5 py-4 text-white shadow-md">
			<div className="text-sm font-medium opacity-90">{label}</div>
			<div className="text-4xl font-bold tabular-nums">{value}</div>
		</div>
	);
}
