import { BrowserWindow, Updater } from "electrobun/main";
import { MIN_WINDOW_SIZE, clampToMin } from "./windowSize";

const DEV_SERVER_PORT = 5173;
const DEV_SERVER_URL = `http://localhost:${DEV_SERVER_PORT}`;

// Check if Vite dev server is running for HMR
async function getMainViewUrl(): Promise<string> {
	const channel = await Updater.localInfo.channel();
	if (channel === "dev") {
		try {
			await fetch(DEV_SERVER_URL, { method: "HEAD" });
			console.log(`HMR enabled: Using Vite dev server at ${DEV_SERVER_URL}`);
			return DEV_SERVER_URL;
		} catch {
			console.log(
				"Vite dev server not running. Run 'hutch run dev:hmr' for HMR support.",
			);
		}
	}
	return "views://mainview/index.html";
}

// Create the main application window
const url = await getMainViewUrl();

const win = new BrowserWindow({
	title: "OptiTools",
	url,
	frame: {
		width: 1180,
		height: 780,
		x: 200,
		y: 200,
	},
});

// Electrobun has no minimum-size option: restore the minimum when the user shrinks the window.
win.on("resize", () => {
	const fixed = clampToMin(win.getSize(), MIN_WINDOW_SIZE);
	if (fixed) win.setSize(fixed.width, fixed.height);
});

console.log("OptiTools started");
