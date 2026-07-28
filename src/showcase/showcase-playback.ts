export type ShowcasePlaybackState = {
  elapsedMs: number;
  playing: boolean;
  complete: boolean;
};

export const SHOWCASE_DATA_SOURCE = "bundled" as const;

export function restartPlayback(): ShowcasePlaybackState {
  return { elapsedMs: 0, playing: true, complete: false };
}
