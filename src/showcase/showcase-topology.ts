export type BranchTopology = {
  branch: string;
  parent: "main" | "develop";
  forkAtMs: number;
  mergeAtMs?: number;
  forkX: number;
  mergeX: number;
};

export const showcaseTopology: BranchTopology[] = [
  { branch: "develop", parent: "main", forkAtMs: 9_000, forkX: 8, mergeX: 92 },
  {
    branch: "feature/agent-memory",
    parent: "develop",
    forkAtMs: 11_000,
    mergeAtMs: 56_000,
    forkX: 13,
    mergeX: 74,
  },
  {
    branch: "feature/search-redesign",
    parent: "develop",
    forkAtMs: 13_000,
    mergeAtMs: 60_500,
    forkX: 17,
    mergeX: 79,
  },
  {
    branch: "feature/offline-sync",
    parent: "develop",
    forkAtMs: 15_000,
    forkX: 21,
    mergeX: 84,
  },
  {
    branch: "hotfix/auth-timeout",
    parent: "main",
    forkAtMs: 62_000,
    mergeAtMs: 67_000,
    forkX: 48,
    mergeX: 72,
  },
  {
    branch: "release/2.4",
    parent: "develop",
    forkAtMs: 71_000,
    forkX: 58,
    mergeX: 91,
  },
];

export function mergeProgress(elapsedMs: number, mergeAtMs?: number) {
  if (mergeAtMs === undefined) return 0;
  return Math.min(1, Math.max(0, (elapsedMs - mergeAtMs) / 2_400));
}
