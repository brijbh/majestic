import { describe, expect, it } from "vitest";
import { restartPlayback, SHOWCASE_DATA_SOURCE } from "./showcase-playback";

describe("showcase playback", () => {
  it("restarts at the beginning in a playing state", () => {
    expect(restartPlayback()).toEqual({ elapsedMs: 0, playing: true, complete: false });
  });
  it("declares bundled data rather than a live network source", () => {
    expect(SHOWCASE_DATA_SOURCE).toBe("bundled");
  });
});
