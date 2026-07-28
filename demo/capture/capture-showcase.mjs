import { spawn, spawnSync } from "node:child_process";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { chromium } from "playwright";
import { CAPTURE_CONFIG, outputNames } from "./capture-config.mjs";

const orientation = process.argv[2] ?? "landscape";
const theme = process.argv[3] ?? "both";
if (!(orientation in CAPTURE_CONFIG))
  throw new Error("Orientation must be landscape or portrait.");
if (!["metro", "retro", "both"].includes(theme))
  throw new Error("Theme must be metro, retro, or both.");
const root = path.resolve(import.meta.dirname, "../..");
const output = outputNames(orientation, root);
await mkdir(path.dirname(output.mp4), { recursive: true });
assertFfmpeg();

const port = 4173;
const baseUrl = process.env.MAJESTIC_PREVIEW_URL ?? `http://127.0.0.1:${port}`;
let server;
if (!process.env.MAJESTIC_PREVIEW_URL) {
  server = spawn(`corepack pnpm vite preview --host 127.0.0.1 --port ${port}`, {
    cwd: root,
    shell: true,
    stdio: "ignore",
    windowsHide: true,
  });
  await waitForServer(baseUrl, 20_000);
}

let browser;
try {
  browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: CAPTURE_CONFIG[orientation],
    recordVideo: { dir: path.dirname(output.webm), size: CAPTURE_CONFIG[orientation] },
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  const externalRequests = [];
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === "127.0.0.1" || url.hostname === "localhost")
      return route.continue();
    externalRequests.push(url.href);
    return route.abort("blockedbyclient");
  });
  const video = page.video();
  await page.goto(
    `${baseUrl}/showcase?orientation=${orientation}&theme=${theme}&autoplay=1&recording=1`,
    { waitUntil: "networkidle" },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => window.__MAJESTIC_SHOWCASE_READY__ === true);
  await page.waitForFunction(
    () => window.__MAJESTIC_SHOWCASE_COMPLETE__ === true,
    null,
    { timeout: 115_000 },
  );
  if (externalRequests.length)
    throw new Error(
      `Showcase attempted external requests:\n${externalRequests.join("\n")}`,
    );
  await page.screenshot({ path: output.poster });
  await page.close();
  await context.close();
  await video.saveAs(output.webm);
  encode(output.webm, output.mp4);
  console.log(`Captured ${orientation}: ${output.mp4}`);
} finally {
  await browser?.close();
  if (server) server.kill();
}

function assertFfmpeg() {
  const check = spawnSync("ffmpeg", ["-version"], {
    stdio: "ignore",
    windowsHide: true,
  });
  if (check.status !== 0)
    throw new Error(
      "FFmpeg was not found. Install FFmpeg and make it available on PATH; no global install is performed by this script.",
    );
}
function encode(input, target) {
  const result = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      input,
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      "18",
      "-r",
      "30",
      "-pix_fmt",
      "yuv420p",
      "-movflags",
      "+faststart",
      target,
    ],
    { stdio: "inherit", windowsHide: true },
  );
  if (result.status !== 0)
    throw new Error("FFmpeg could not encode the showcase video.");
}
async function waitForServer(url, timeout) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      /* still starting */
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error(
    `Vite preview did not become ready at ${url}. Run the production build first.`,
  );
}
