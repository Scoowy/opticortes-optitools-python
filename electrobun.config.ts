import type { ElectrobunConfig } from "electrobun";

export default {
	app: {
		name: "OptiTools",
		identifier: "ec.opticortes.optitools",
		version: "2.0.0",
	},
	build: {
		mainProcess: "bun",
		bun: {
			entrypoint: "src/bun/index.ts",
		},
		// Vite builds to dist/, we copy from there
		copy: {
			"dist/index.html": "views/mainview/index.html",
			"dist/assets": "views/mainview/assets",
		},
		// Ignore Vite output in watch mode — HMR handles view rebuilds separately
		watchIgnore: ["dist/**"],
		mac: {
			bundleCEF: false,
		},
		linux: {
			bundleCEF: false,
		},
		win: {
			icon: "imgs/OptiTool-Icon.ico",
			bundleCEF: false,
		},
	},
} satisfies ElectrobunConfig;
