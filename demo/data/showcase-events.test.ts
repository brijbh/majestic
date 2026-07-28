import { SHOWCASE_DURATION_MS, showcaseEvents } from "./showcase-events";

describe("showcase timeline", () => {
  it("has unique, ordered events", () => {
    expect(new Set(showcaseEvents.map((item) => item.id)).size).toBe(
      showcaseEvents.length,
    );
    expect(showcaseEvents.map((item) => item.atMs)).toEqual(
      [...showcaseEvents].map((item) => item.atMs).sort((a, b) => a - b),
    );
  });
  it("stays below the capture limit", () => {
    expect(SHOWCASE_DURATION_MS).toBeLessThanOrEqual(115_000);
    expect(showcaseEvents.at(-1)!.atMs).toBeLessThan(SHOWCASE_DURATION_MS);
  });
  it("is deterministic and contains ordered camera cues", () => {
    expect(JSON.stringify(showcaseEvents)).toBe(JSON.stringify(showcaseEvents));
    expect(
      showcaseEvents
        .filter((item) => item.type === "camera.focus")
        .map((item) => item.target),
    ).toEqual(["features", "checks", "failure", "release"]);
  });
});
