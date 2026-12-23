import { useEffect, useState } from "react";
import pkg from "../../package.json";
import logo from "./assets/OptiTool-Icon.png";
import { ToolIcon } from "./components/ToolIcon";
import { AboutDialog } from "./components/AboutDialog";
import { ThemeSelector } from "./components/ThemeSelector";
import { type ThemeMode, applyTheme, loadTheme, saveTheme } from "./theme";
import { type ToolId, closeTab, emptyTabs, openTab } from "./tabs";
import { HalfPlankTool } from "./tools/HalfPlankTool";
import { PriceM2Tool } from "./tools/PriceM2Tool";

const TOOLS: Record<ToolId, { title: string; description: string }> = {
	priceM2: {
		title: "Precio por m²",
		description: "Calcula el precio de una pieza a partir del tablero y ubícala en el plano de corte.",
	},
	halfPlank: {
		title: "Media plancha",
		description: "Costo real con descuento y PVP de medio tablero.",
	},
};
const TOOL_IDS = Object.keys(TOOLS) as ToolId[];

function App() {
	const [state, setState] = useState(emptyTabs);
	const [aboutOpen, setAboutOpen] = useState(false);
	const [theme, setTheme] = useState<ThemeMode>(() =>
		typeof localStorage === "undefined" ? "system" : loadTheme(localStorage),
	);
	const changeTheme = (mode: ThemeMode) => {
		setTheme(mode);
		saveTheme(localStorage, mode);
	};
	useEffect(() => applyTheme(theme, document.documentElement), [theme]);
	const open = (tool: ToolId) => setState((s) => openTab(s, tool));

	return (
		<div className="flex h-screen bg-page text-ink">
			<aside className="flex w-56 shrink-0 flex-col bg-sidebar p-4 text-sidebar-ink">
				<div className="mb-6 flex items-center gap-3 px-1">
					<img src={logo} alt="" className="h-9 w-9" />
					<div>
						<div className="text-lg font-bold leading-tight">OptiTools</div>
						<div className="text-xs opacity-60">OptiCortes</div>
					</div>
				</div>
				<nav className="flex flex-col gap-1" aria-label="Herramientas">
					{TOOL_IDS.map((tool) => (
						<button
							key={tool}
							onClick={() => open(tool)}
							className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium opacity-90 transition hover:bg-white/10 hover:opacity-100"
						>
							<ToolIcon tool={tool} className="h-6 w-6 text-brand" />
							{TOOLS[tool].title}
						</button>
					))}
				</nav>
				<div className="mt-auto">
					<ThemeSelector mode={theme} onChange={changeTheme} />
				</div>
				<button
					onClick={() => setAboutOpen(true)}
					className="mt-2 rounded-lg px-3 py-2 text-left text-sm opacity-60 transition hover:bg-white/10 hover:opacity-100"
				>
					Acerca de · v{pkg.version}
				</button>
			</aside>

			<div className="flex min-w-0 flex-1 flex-col">
				{state.tabs.length > 0 ? (
					<nav className="flex gap-1 overflow-x-auto border-b border-line bg-surface-alt px-3 pt-2" role="tablist">
						{state.tabs.map((tab) => {
							const active = tab.id === state.activeId;
							return (
								<div
									key={tab.id}
									role="tab"
									aria-selected={active}
									className={`flex items-center gap-2 rounded-t-lg border border-b-0 px-3 py-1.5 text-sm transition-colors ${
										active ? "border-line bg-page font-semibold text-accent" : "border-transparent text-muted hover:text-ink"
									}`}
								>
									<button onClick={() => setState((s) => ({ ...s, activeId: tab.id }))}>
										{TOOLS[tab.tool].title}
									</button>
									<button
										aria-label={`Cerrar ${TOOLS[tab.tool].title}`}
										onClick={() => setState((s) => closeTab(s, tab.id))}
										className="rounded px-1 text-muted hover:bg-line hover:text-ink"
									>
										×
									</button>
								</div>
							);
						})}
					</nav>
				) : null}

				<main className="min-h-0 flex-1 overflow-auto p-4">
					{state.tabs.length === 0 ? (
						<div className="fade-in mx-auto max-w-3xl pt-10">
							<h1 className="text-3xl font-bold">Bienvenido</h1>
							<p className="mt-2 text-muted">Elige una herramienta para empezar.</p>
							<div className="mt-8 grid gap-4 sm:grid-cols-2">
								{TOOL_IDS.map((tool) => (
									<button
										key={tool}
										data-testid="tool-card"
										onClick={() => open(tool)}
										className="flex flex-col items-start justify-start rounded-2xl border border-line bg-surface p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-accent hover:shadow-md"
									>
										<ToolIcon tool={tool} className="mb-3 h-10 w-10 text-accent" />
										<div className="text-lg font-semibold">{TOOLS[tool].title}</div>
										<p className="mt-1 text-sm text-muted">{TOOLS[tool].description}</p>
									</button>
								))}
							</div>
						</div>
					) : (
						// All tabs stay mounted (hidden) so their inputs survive tab switches.
						state.tabs.map((tab) => (
							<div key={tab.id} hidden={tab.id !== state.activeId} className="fade-in mx-auto h-full max-w-6xl">
								{tab.tool === "priceM2" ? <PriceM2Tool /> : <HalfPlankTool />}
							</div>
						))
					)}
				</main>
			</div>

			{aboutOpen ? (
				<AboutDialog version={pkg.version} author={pkg.author} onClose={() => setAboutOpen(false)} />
			) : null}
		</div>
	);
}

export default App;
