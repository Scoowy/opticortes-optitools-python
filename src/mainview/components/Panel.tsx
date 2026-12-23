import type { ReactNode } from "react";

export function Panel({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
			<h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand">
				<span className="h-4 w-1 rounded bg-brand" />
				{title}
			</h2>
			<div className="flex flex-col gap-4">{children}</div>
		</section>
	);
}
