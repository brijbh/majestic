import path from "node:path";

export const CAPTURE_CONFIG = {
  landscape: { width: 1920, height: 1080 },
  portrait: { width: 1080, height: 1920 },
};

export function outputNames(orientation, root = process.cwd()) {
  if (!(orientation in CAPTURE_CONFIG))
    throw new Error(`Unknown orientation: ${orientation}`);
  const base = path.join(root, "demo", "output", `majestic-showcase-${orientation}`);
  return { mp4: `${base}.mp4`, webm: `${base}.webm`, poster: `${base}-poster.png` };
}
