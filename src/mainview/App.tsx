import { useState } from "react";
import pkg from "../../package.json";
import halfPlankIcon from "./assets/HalfPlankPrice-Icon.png";
import priceM2Icon from "./assets/SquareMeterPrice-Icon.png";
import { AboutDialog } from "./components/AboutDialog";
import { type ToolId, closeTab, emptyTabs, openTab } from "./tabs";
import { HalfPlankTool } from "./tools/HalfPlankTool";
import { PriceM2Tool } from "./tools/PriceM2Tool";

const TOOLS: Record<ToolId, { title: string; icon: string }> = {
	priceM2: { title: "Precio por m²", icon: priceM2Icon },
	halfPlank: { title: "Media plancha", icon: halfPlankIcon },
};

function App() {
	const [state, setState] = useState(emptyTabs);
	const [aboutOpen, setAboutOpen] = useState(false);

	return (
		<div className="flex h-screen flex-col bg-page text-ink">
			<header className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2">
				<span className="mr-3 text-lg font-bold text-brand">OptiTools</span>
				{(Object.keys(TOOLS) as ToolId[]).map((tool) => (
					<button
						key={tool}
						onClick={() => setState((s) => openTab(s, tool))}
						className="flex items-center gap-2 rounded-lg border border-line px-3 py-1.5 text-sm font-medium hover:bg-surface-alt"
					>
						<img src={TOOLS[tool].icon} alt="" className="h-5 w-5" />
						{TOOLS[tool].title}
					</button>
				))}
				<button
					onClick={() => setAboutOpen(true)}
					className="ml-auto rounded-lg px-3 py-1.5 text-sm text-muted hover:bg-surface-alt"
				>
					Acerca de
				</button>
			</header>

			{state.tabs.length > 0 ? (
				<nav className="flex gap-1 overflow-x-auto border-b border-line bg-surface-alt px-3 pt-2" role="tablist">
					{state.tabs.map((tab) => {
						const active = tab.id === state.activeId;
						return (
							<div
								key={tab.id}
								role="tab"
								aria-selected={active}
								className={`flex items-center gap-2 rounded-t-lg border border-b-0 px-3 py-1.5 text-sm ${
									active ? "border-line bg-page font-semibold" : "border-transparent text-muted"
								}`}
							>
								<button onClick={() => setState((s) => ({ ...s, activeId: tab.id }))}>
									{TOOLS[tab.tool].title}
								</button>
								<button
									aria-label={`Cerrar ${TOOLS[tab.tool].title}`}
									onClick={() => setState((s) => closeTab(s, tab.id))}
									className="rounded px-1 hover:bg-line"
								>
									×
								</button>
							</div>
						);
					})}
				</nav>
			) : null}

			<main className="flex-1 overflow-auto p-5">
				{state.tabs.length === 0 ? (
					<p className="mt-20 text-center text-muted">
						Elige una herramienta de la barra superior para empezar.
					</p>
				) : (
					// All tabs stay mounted (hidden) so their inputs survive tab switches.
					state.tabs.map((tab) => (
						<div key={tab.id} hidden={tab.id !== state.activeId}>
							{tab.tool === "priceM2" ? <PriceM2Tool /> : <HalfPlankTool />}
						</div>
					))
				)}
			</main>

			{aboutOpen ? (
				<AboutDialog
					version={pkg.version}
					author={pkg.author}
					onClose={() => setAboutOpen(false)}
				/>
			) : null}
		</div>
	);
}

export default App;
