import type { ThemeMode } from "../theme";

const OPTIONS: { mode: ThemeMode; label: string }[] = [
	{ mode: "light", label: "Claro" },
	{ mode: "dark", label: "Oscuro" },
	{ mode: "system", label: "Sistema" },
];

function Icon({ mode }: { mode: ThemeMode }) {
	return (
		<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
			{mode === "light" ? (
				<>
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
				</>
			) : mode === "dark" ? (
				<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
			) : (
				<>
					<rect x="3" y="4" width="18" height="12" rx="2" />
					<path d="M8 20h8M12 16v4" />
				</>
			)}
		</svg>
	);
}

type Props = { mode: ThemeMode; onChange: (mode: ThemeMode) => void };

export function ThemeSelector({ mode, onChange }: Props) {
	return (
		<div role="group" aria-label="Modo de color" className="flex rounded-lg bg-white/10 p-0.5">
			{OPTIONS.map((o) => {
				const active = o.mode === mode;
				return (
					<button
						key={o.mode}
						aria-label={o.label}
						aria-pressed={active}
						title={o.label}
						onClick={() => onChange(o.mode)}
						className={`flex flex-1 items-center justify-center rounded-md py-1.5 transition-colors ${
							active ? "bg-brand text-on-brand shadow-sm" : "text-sidebar-ink/70 hover:bg-white/10 hover:text-sidebar-ink"
						}`}
					>
						<Icon mode={o.mode} />
					</button>
				);
			})}
		</div>
	);
}
