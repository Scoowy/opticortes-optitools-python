import type { ReactNode } from "react";

type PanelProps = { title: string; children: ReactNode; grow?: boolean };

export function Panel({ title, children, grow = false }: PanelProps) {
	return (
		<section className={`flex flex-col rounded-2xl border border-line bg-surface p-4 shadow-sm ${grow ? "min-h-0 flex-1" : "self-start"}`}>
			<h2 className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent">
				<span className="h-3.5 w-1 rounded bg-brand" />
				{title}
			</h2>
			<div className={`flex flex-col gap-3 ${grow ? "min-h-0 flex-1" : ""}`}>{children}</div>
		</section>
	);
}
