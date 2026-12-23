import type { ReactNode } from "react";

export function Panel({ title, children }: { title: string; children: ReactNode }) {
	return (
		<section className="rounded-2xl border border-line bg-surface p-5 shadow-sm">
			<h2 className="mb-4 text-lg font-semibold text-ink">{title}</h2>
			<div className="flex flex-col gap-4">{children}</div>
		</section>
	);
}
