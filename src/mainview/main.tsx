import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { applyTheme, loadTheme } from "./theme";

// Apply the saved mode before the first paint to avoid a flash of the wrong theme.
try {
	applyTheme(loadTheme(localStorage), document.documentElement);
} catch {}

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>,
);
