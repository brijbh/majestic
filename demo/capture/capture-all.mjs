import { spawnSync } from "node:child_process";
import path from "node:path";

for (const orientation of ["landscape", "portrait"]) {
  const result = spawnSync(
    process.execPath,
    [path.join(import.meta.dirname, "capture-showcase.mjs"), orientation, "both"],
    { stdio: "inherit" },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
}
