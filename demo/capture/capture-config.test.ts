import { describe, expect, it } from "vitest";
import { CAPTURE_CONFIG, outputNames } from "./capture-config.mjs";

describe("capture configuration", () => {
  it("uses exact landscape and portrait viewports", () => {
    expect(CAPTURE_CONFIG.landscape).toEqual({ width: 1920, height: 1080 });
    expect(CAPTURE_CONFIG.portrait).toEqual({ width: 1080, height: 1920 });
  });
  it("generates stable output names", () => {
    expect(outputNames("portrait", "C:/project").mp4.replaceAll("\\", "/")).toBe(
      "C:/project/demo/output/majestic-showcase-portrait.mp4",
    );
  });
});
