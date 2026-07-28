export const SHOWCASE_DURATION_MS = 108_000;

export type ShowcaseEventType =
  | "title-card.show"
  | "repository.loaded"
  | "branch.created"
  | "commit.pushed"
  | "pull-request.opened"
  | "review.requested"
  | "review.comment-added"
  | "review.changes-requested"
  | "review.approved"
  | "checks.started"
  | "check.completed"
  | "checks.failed"
  | "checks.passed"
  | "pull-request.merged"
  | "release.created"
  | "deployment.started"
  | "deployment.completed"
  | "theme.transition"
  | "camera.focus"
  | "closing-card.show";

export type ShowcaseEvent = {
  id: string;
  atMs: number;
  type: ShowcaseEventType;
  title: string;
  detail: string;
  branch?: string;
  actor?: string;
  status?: "active" | "success" | "failed" | "warning";
  target?: string;
};

const event = (
  id: string,
  atMs: number,
  type: ShowcaseEventType,
  title: string,
  detail: string,
  extra: Partial<ShowcaseEvent> = {},
): ShowcaseEvent => ({ id, atMs, type, title, detail, ...extra });

export const showcaseEvents: ShowcaseEvent[] = [
  event(
    "opening-title",
    0,
    "title-card.show",
    "MAJESTIC",
    "Watch your repository come alive.",
  ),
  event(
    "repo-loaded",
    5_500,
    "repository.loaded",
    "Repository connected",
    "signalworks/orbit-console",
    { status: "success" },
  ),
  event(
    "branch-main",
    7_000,
    "branch.created",
    "Main line online",
    "Protected production branch",
    { branch: "main", actor: "maya" },
  ),
  event(
    "branch-develop",
    9_000,
    "branch.created",
    "Develop line formed",
    "Integration workstream",
    { branch: "develop", actor: "arun" },
  ),
  event(
    "branch-memory",
    11_000,
    "branch.created",
    "Feature branch created",
    "Agent memory foundation",
    { branch: "feature/agent-memory", actor: "maya" },
  ),
  event(
    "branch-search",
    13_000,
    "branch.created",
    "Feature branch created",
    "Search redesign",
    { branch: "feature/search-redesign", actor: "leah" },
  ),
  event(
    "branch-offline",
    15_000,
    "branch.created",
    "Feature branch created",
    "Offline synchronization",
    { branch: "feature/offline-sync", actor: "sam" },
  ),
  event(
    "camera-development",
    17_000,
    "camera.focus",
    "Development burst",
    "Following active feature trains",
    { target: "features" },
  ),
  event(
    "commit-memory-1",
    18_500,
    "commit.pushed",
    "Commit pushed",
    "Persist agent context snapshots",
    { branch: "feature/agent-memory", actor: "maya" },
  ),
  event(
    "commit-search-1",
    20_000,
    "commit.pushed",
    "Commit pushed",
    "Add command palette search",
    { branch: "feature/search-redesign", actor: "leah" },
  ),
  event(
    "commit-offline-1",
    21_500,
    "commit.pushed",
    "Commit pushed",
    "Queue mutations while offline",
    { branch: "feature/offline-sync", actor: "sam" },
  ),
  event(
    "pr-memory",
    23_000,
    "pull-request.opened",
    "PR #241 opened",
    "Agent memory foundation",
    { branch: "feature/agent-memory", actor: "maya" },
  ),
  event(
    "pr-search",
    25_000,
    "pull-request.opened",
    "PR #242 opened",
    "Search redesign",
    { branch: "feature/search-redesign", actor: "leah" },
  ),
  event(
    "pr-offline",
    27_000,
    "pull-request.opened",
    "PR #243 opened",
    "Offline synchronization",
    { branch: "feature/offline-sync", actor: "sam" },
  ),
  event(
    "review-memory",
    29_000,
    "review.requested",
    "Review requested",
    "Arun and Noor assigned to #241",
    { branch: "feature/agent-memory", actor: "arun" },
  ),
  event(
    "comment-search",
    31_000,
    "review.comment-added",
    "Review comment",
    "Polish empty-state keyboard flow",
    { branch: "feature/search-redesign", actor: "theo" },
  ),
  event(
    "changes-offline",
    33_000,
    "review.changes-requested",
    "Changes requested",
    "Resolve sync conflict ordering",
    { branch: "feature/offline-sync", actor: "noor", status: "warning" },
  ),
  event(
    "camera-checks",
    35_000,
    "camera.focus",
    "Checks in motion",
    "CI platforms are now busy",
    { target: "checks" },
  ),
  event(
    "checks-memory",
    36_000,
    "checks.started",
    "Checks started",
    "Build · Unit · Security",
    { branch: "feature/agent-memory", status: "active" },
  ),
  event(
    "checks-search",
    37_500,
    "checks.started",
    "Checks started",
    "Build · Integration · A11y",
    { branch: "feature/search-redesign", status: "active" },
  ),
  event(
    "checks-offline",
    39_000,
    "checks.started",
    "Checks started",
    "Build · Integration · Security",
    { branch: "feature/offline-sync", status: "active" },
  ),
  event(
    "memory-pass",
    42_000,
    "checks.passed",
    "All checks passed",
    "PR #241 is ready",
    { branch: "feature/agent-memory", status: "success" },
  ),
  event(
    "search-pass",
    44_500,
    "check.completed",
    "Accessibility passed",
    "Search keyboard flow verified",
    { branch: "feature/search-redesign", status: "success" },
  ),
  event(
    "offline-fail",
    46_000,
    "checks.failed",
    "Integration failed",
    "Conflict queue ordering mismatch",
    { branch: "feature/offline-sync", status: "failed" },
  ),
  event(
    "camera-failure",
    46_500,
    "camera.focus",
    "Red signal",
    "PR #243 is waiting for a fix",
    { target: "failure" },
  ),
  event(
    "offline-fix",
    49_000,
    "commit.pushed",
    "Fix commit pushed",
    "Serialize offline queue replay",
    { branch: "feature/offline-sync", actor: "sam" },
  ),
  event(
    "offline-rerun",
    50_500,
    "checks.started",
    "Checks re-running",
    "Integration suite restarted",
    { branch: "feature/offline-sync", status: "active" },
  ),
  event(
    "offline-pass",
    52_500,
    "checks.passed",
    "Recovery complete",
    "Signal changed to green",
    { branch: "feature/offline-sync", status: "success" },
  ),
  event(
    "approve-memory",
    54_000,
    "review.approved",
    "Approved",
    "PR #241 approved by Arun",
    { branch: "feature/agent-memory", actor: "arun", status: "success" },
  ),
  event(
    "merge-memory",
    56_000,
    "pull-request.merged",
    "Merged at junction",
    "Agent memory joined develop",
    { branch: "feature/agent-memory", status: "success" },
  ),
  event(
    "approve-search",
    58_000,
    "review.approved",
    "Approved",
    "PR #242 approved by Theo",
    { branch: "feature/search-redesign", actor: "theo", status: "success" },
  ),
  event(
    "merge-search",
    60_500,
    "pull-request.merged",
    "Merged at junction",
    "Search redesign joined develop",
    { branch: "feature/search-redesign", status: "success" },
  ),
  event(
    "hotfix-branch",
    62_000,
    "branch.created",
    "Hotfix dispatched",
    "Authentication timeout route",
    { branch: "hotfix/auth-timeout", actor: "noor", status: "warning" },
  ),
  event(
    "hotfix-commit",
    63_500,
    "commit.pushed",
    "Hotfix commit",
    "Extend token refresh grace period",
    { branch: "hotfix/auth-timeout", actor: "noor" },
  ),
  event(
    "hotfix-pass",
    65_000,
    "checks.passed",
    "Hotfix checks passed",
    "Fast route cleared",
    { branch: "hotfix/auth-timeout", status: "success" },
  ),
  event(
    "hotfix-merge",
    67_000,
    "pull-request.merged",
    "Hotfix merged",
    "PR #244 joined main",
    { branch: "hotfix/auth-timeout", status: "success" },
  ),
  event(
    "camera-release",
    69_000,
    "camera.focus",
    "Release route",
    "Following the v2.4 train",
    { target: "release" },
  ),
  event(
    "release-branch",
    71_000,
    "branch.created",
    "Release train formed",
    "release/2.4",
    { branch: "release/2.4", actor: "maya" },
  ),
  event(
    "release-checks",
    73_000,
    "checks.started",
    "Release checks",
    "Bundle · E2E · Security",
    { branch: "release/2.4", status: "active" },
  ),
  event(
    "release-pass",
    76_000,
    "checks.passed",
    "Release checks passed",
    "Ready to tag",
    { branch: "release/2.4", status: "success" },
  ),
  event(
    "release-created",
    78_000,
    "release.created",
    "v2.4.0 created",
    "Orbit Console 2.4",
    { branch: "release/2.4", status: "success" },
  ),
  event(
    "deploy-start",
    80_000,
    "deployment.started",
    "Production deployment",
    "Rolling out v2.4.0",
    { branch: "main", status: "active" },
  ),
  event(
    "retro-transition",
    82_000,
    "theme.transition",
    "Retro signal received",
    "Switching to pixel district",
    { target: "retro" },
  ),
  event(
    "retro-commit",
    86_000,
    "commit.pushed",
    "Pixel commit",
    "Tune station lanterns",
    { branch: "develop", actor: "leah" },
  ),
  event(
    "retro-review",
    89_000,
    "review.requested",
    "Conductor review",
    "Theo boards the review car",
    { branch: "develop", actor: "theo" },
  ),
  event(
    "retro-smoke",
    92_000,
    "checks.failed",
    "Signal sputter",
    "One flaky lantern check",
    { branch: "develop", status: "failed" },
  ),
  event(
    "retro-fix",
    94_000,
    "commit.pushed",
    "Quick repair",
    "Replace lantern timing fuse",
    { branch: "develop", actor: "arun" },
  ),
  event(
    "retro-merge",
    96_000,
    "pull-request.merged",
    "Pixel express merged",
    "District lights restored",
    { branch: "develop", status: "success" },
  ),
  event(
    "deploy-complete",
    98_000,
    "deployment.completed",
    "Production arrived",
    "v2.4.0 is live",
    { branch: "main", status: "success" },
  ),
  event(
    "closing",
    99_000,
    "closing-card.show",
    "MAJESTIC",
    "Live Git Activity Transit Map",
    { status: "success" },
  ),
];

export function eventsAt(elapsedMs: number) {
  return showcaseEvents.filter((item) => item.atMs <= elapsedMs);
}
