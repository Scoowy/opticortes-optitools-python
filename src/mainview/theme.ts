export type ThemeMode = "light" | "dark" | "system";

export const THEME_KEY = "optitools.theme";

type RootLike = { setAttribute(name: string, value: string): void; removeAttribute(name: string): void };
type StorageLike = { getItem(key: string): string | null; setItem(key: string, value: string): void };

export function parseTheme(value: string | null): ThemeMode {
	return value === "light" || value === "dark" ? value : "system";
}

/** light/dark force the scheme with data-theme; system removes it so the OS decides. */
export function applyTheme(mode: ThemeMode, root: RootLike): void {
	if (mode === "system") root.removeAttribute("data-theme");
	else root.setAttribute("data-theme", mode);
}

/** Never throws: storage can be blocked in some webviews. */
export function loadTheme(storage: StorageLike): ThemeMode {
	try {
		return parseTheme(storage.getItem(THEME_KEY));
	} catch {
		return "system";
	}
}

export function saveTheme(storage: StorageLike, mode: ThemeMode): void {
	try {
		storage.setItem(THEME_KEY, mode);
	} catch {
		// Preference just won't persist.
	}
}
