import { spawn } from "node:child_process";
import path from "node:path";
import { chromium } from "playwright";

const root = path.resolve(import.meta.dirname, "../..");
const baseUrl = "http://127.0.0.1:4174";
const server = spawn("corepack pnpm vite preview --host 127.0.0.1 --port 4174", {
  cwd: root,
  shell: true,
  stdio: "ignore",
  windowsHide: true,
});

let browser;
try {
  await waitForServer();
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  await verifyMoment(page, "landscape", 56_800);
  await page.setViewportSize({ width: 1080, height: 1920 });
  await verifyMoment(page, "portrait", 67_800);
  console.log("Branching verification passed in landscape and portrait.");
} finally {
  await browser?.close();
  server.kill();
}

async function verifyMoment(page, orientation, elapsedMs) {
  await page.goto(
    `${baseUrl}/showcase?orientation=${orientation}&theme=metro&autoplay=0&recording=1`,
  );
  await page.waitForFunction(() => window.__MAJESTIC_SHOWCASE_READY__ === true);
  await page
    .locator('input[aria-label="Showcase timeline"]')
    .fill(String(elapsedMs));
  await page.waitForTimeout(250);
  const connectors = await page.locator(".fork-connector").count();
  const crossover = await page.locator(".crossover-train").count();
  if (connectors < 3 || crossover < 1) {
    throw new Error(
      `${orientation} topology missing: ${connectors} forks, ${crossover} crossover trains.`,
    );
  }
  await page.screenshot({
    path: path.join(root, "demo", "output", `branching-${orientation}.png`),
  });
}

async function waitForServer() {
  const started = Date.now();
  while (Date.now() - started < 20_000) {
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // Preview is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Vite preview did not start for branching verification.");
}
