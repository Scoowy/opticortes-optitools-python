# OptiTools

Set of calculation tools for **OptiCortes** (plank price per m², half-plank pricing).

Version 2 is a rewrite of the original PyQt5 app using
[Electrobun](https://electrobun.dev) + React + Tailwind. The legacy Python version
lives at the tag `legacy-python-v1.1.0`.

## Structure

- `src/core/`: pure calculation logic (no UI, full precision, covered by tests).
- `src/mainview/`: React UI.
- `src/bun/`: Electrobun main process.

## Commands

```sh
hutch run install     # install dependencies
bun test              # run unit tests
hutch run dev:hmr     # development with hot reload
hutch run build       # production build
```

Calculations use full precision; rounding is applied only when displaying values.

## Build (Windows)

`hutch run build` creates the stable installer under `build/` (`OptiTools-Setup-*.exe`
inside the generated zip). `hutch run build:canary` creates a canary build.
Installers are not code-signed, so Windows SmartScreen may show a warning.

## Tools

- **Precio por m²**: plank area (cm → m²), price per m², and piece PVP.
- **Media plancha**: real cost after discount and half-plank PVP.
