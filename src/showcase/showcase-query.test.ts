import { parseShowcaseOptions } from "./showcase-query";
import { describe, expect, it } from "vitest";

describe("parseShowcaseOptions", () => {
  it("uses safe defaults", () => {
    expect(parseShowcaseOptions("")).toEqual({
      orientation: "landscape",
      theme: "both",
      autoplay: true,
      recording: false,
      durationMs: 108_000,
    });
  });
  it("selects portrait and fixed themes", () => {
    expect(
      parseShowcaseOptions(
        "?orientation=portrait&theme=retro&autoplay=0&recording=1&duration=90000",
      ),
    ).toEqual({
      orientation: "portrait",
      theme: "retro",
      autoplay: false,
      recording: true,
      durationMs: 90_000,
    });
  });
  it("rejects invalid values and excessive duration", () => {
    expect(
      parseShowcaseOptions("?orientation=square&theme=neon&duration=120000"),
    ).toMatchObject({ orientation: "landscape", theme: "both", durationMs: 108_000 });
  });
});
