export type ShowcaseOrientation = "landscape" | "portrait";
export type ShowcaseTheme = "metro" | "retro" | "both";

export type ShowcaseOptions = {
  orientation: ShowcaseOrientation;
  theme: ShowcaseTheme;
  autoplay: boolean;
  recording: boolean;
  durationMs: number;
};

export function parseShowcaseOptions(search: string): ShowcaseOptions {
  const params = new URLSearchParams(search);
  const orientation = params.get("orientation");
  const theme = params.get("theme");
  const duration = Number(params.get("duration"));
  return {
    orientation: orientation === "portrait" ? "portrait" : "landscape",
    theme: theme === "metro" || theme === "retro" ? theme : "both",
    autoplay: params.get("autoplay") !== "0",
    recording: params.get("recording") === "1",
    durationMs:
      Number.isFinite(duration) && duration >= 10_000 && duration <= 115_000
        ? duration
        : 108_000,
  };
}
