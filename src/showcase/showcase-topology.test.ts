import { describe, expect, it } from "vitest";
import { mergeProgress, showcaseTopology } from "./showcase-topology";

describe("showcase branch topology", () => {
  it("connects every child to a stable parent", () => {
    expect(showcaseTopology.map((item) => [item.branch, item.parent])).toEqual([
      ["develop", "main"],
      ["feature/agent-memory", "develop"],
      ["feature/search-redesign", "develop"],
      ["feature/offline-sync", "develop"],
      ["hotfix/auth-timeout", "main"],
      ["release/2.4", "develop"],
    ]);
  });

  it("animates a merge crossover deterministically", () => {
    expect(mergeProgress(55_000, 56_000)).toBe(0);
    expect(mergeProgress(57_200, 56_000)).toBe(0.5);
    expect(mergeProgress(59_000, 56_000)).toBe(1);
  });
});
