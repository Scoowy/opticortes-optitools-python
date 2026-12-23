export function TotalsBar({ children, columns }: { children: React.ReactNode; columns: string }) {
	return <div className={`grid gap-3 ${columns}`}>{children}</div>;
}
