# Majestic scripted showcase

The showcase is a deterministic, self-contained product demonstration of Majestic. It tells a 108-second development story for the entirely fictional `signalworks/orbit-console` repository and never calls GitHub or another remote API.

## Interactive use

```powershell
corepack pnpm demo:showcase
```

Open `/showcase`. Controls support pause/resume, restart, timeline scrubbing, Space to pause, `R` to restart, and Escape to leave fullscreen.

URL parameters:

- `orientation=landscape|portrait` (default: `landscape`)
- `theme=metro|retro|both` (default: `both`)
- `autoplay=0|1` (default: `1`)
- `recording=0|1` (forces normal motion for capture)
- `duration=10000..115000` (milliseconds; default: `108000`)

Examples: `/showcase?orientation=portrait&theme=both` and `/showcase?theme=retro&autoplay=0`.

## Video capture

Install dependencies and the Playwright Chromium browser once, then build:

```powershell
corepack pnpm install
corepack pnpm exec playwright install chromium
corepack pnpm build
```

FFmpeg must be installed and available on `PATH`. Capture checks for it and exits clearly; it never installs or changes global software.

```powershell
corepack pnpm demo:capture:landscape
corepack pnpm demo:capture:portrait
corepack pnpm demo:capture:all
corepack pnpm demo:capture:metro
corepack pnpm demo:capture:retro
corepack pnpm demo:verify:branching
```

The workflow starts a local Vite production preview, blocks non-local browser requests, records at the exact viewport, creates a poster, and encodes an H.264/yuv420p MP4. Outputs are stored under `demo/output/`:

- `majestic-showcase-landscape.mp4` — 1920×1080
- `majestic-showcase-portrait.mp4` — 1080×1920
- matching `.webm` intermediates and `-poster.png` images

Generated media is ignored because it is large, reproducible output. Only `.gitkeep` is committed.

The branching verifier jumps to deterministic merge moments in both layouts and confirms that fork connectors, illuminated junctions, and crossover trains render before writing ignored diagnostic screenshots.

## Troubleshooting and known limitations

- If Chromium is missing, run `corepack pnpm exec playwright install chromium`.
- If preview cannot start, run `corepack pnpm build` first or set `MAJESTIC_PREVIEW_URL` to an existing preview.
- Capture is intentionally silent. Encoding speed depends on the machine.
- Browser WebM cadence may vary slightly under load; event ordering and timings remain deterministic.
- The demo uses original CSS pixel art and generated initials, never real contributor photographs.
