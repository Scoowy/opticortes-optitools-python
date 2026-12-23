export type ToolId = "priceM2" | "halfPlank";
export type Tab = { id: string; tool: ToolId };
export type TabsState = { tabs: Tab[]; activeId: string | null };

export const emptyTabs: TabsState = { tabs: [], activeId: null };

let counter = 0;

export function openTab(state: TabsState, tool: ToolId): TabsState {
	const tab: Tab = { id: `${tool}-${++counter}`, tool };
	return { tabs: [...state.tabs, tab], activeId: tab.id };
}

export function closeTab(state: TabsState, id: string): TabsState {
	const index = state.tabs.findIndex((t) => t.id === id);
	if (index === -1) return state;
	const tabs = state.tabs.filter((t) => t.id !== id);
	if (tabs.length === 0) return emptyTabs;
	if (state.activeId !== id) return { tabs, activeId: state.activeId };
	return { tabs, activeId: tabs[Math.max(0, index - 1)].id };
}
