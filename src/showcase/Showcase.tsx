import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { showcaseContributors } from "../../demo/data/showcase-contributors";
import {
  SHOWCASE_DURATION_MS,
  eventsAt,
  type ShowcaseEvent,
} from "../../demo/data/showcase-events";
import { showcaseRepository } from "../../demo/data/showcase-repository";
import { parseShowcaseOptions } from "./showcase-query";
import { restartPlayback } from "./showcase-playback";
import { mergeProgress, showcaseTopology } from "./showcase-topology";
import "./showcase.css";

declare global {
  interface Window {
    __MAJESTIC_SHOWCASE_READY__?: boolean;
    __MAJESTIC_SHOWCASE_COMPLETE__?: boolean;
    __MAJESTIC_SHOWCASE_RESTART__?: () => void;
  }
}

const branchMeta = [
  { name: "main", short: "MAIN", color: "#53dcff" },
  { name: "develop", short: "DEV", color: "#c68cff" },
  { name: "feature/agent-memory", short: "MEMORY", color: "#82ee94" },
  { name: "feature/search-redesign", short: "SEARCH", color: "#ffcc68" },
  { name: "feature/offline-sync", short: "OFFLINE", color: "#ff8298" },
  { name: "release/2.4", short: "RELEASE", color: "#ff9f5b" },
  { name: "hotfix/auth-timeout", short: "HOTFIX", color: "#ff5f70" },
] as const;

const stages = ["CODE", "PR", "REVIEW", "CHECKS", "MERGE", "RELEASE", "PROD"];

export function Showcase() {
  const options = useMemo(() => parseShowcaseOptions(window.location.search), []);
  const [elapsed, setElapsed] = useState(0);
  const [playing, setPlaying] = useState(options.autoplay);
  const startRef = useRef(performance.now());
  const elapsedRef = useRef(0);
  const playbackRate = SHOWCASE_DURATION_MS / options.durationMs;

  const restart = useCallback(() => {
    const next = restartPlayback();
    elapsedRef.current = next.elapsedMs;
    setElapsed(next.elapsedMs);
    startRef.current = performance.now();
    setPlaying(next.playing);
    window.__MAJESTIC_SHOWCASE_COMPLETE__ = next.complete;
  }, []);

  useEffect(() => {
    window.__MAJESTIC_SHOWCASE_READY__ = true;
    window.__MAJESTIC_SHOWCASE_RESTART__ = restart;
    document.documentElement.dataset.showcaseReady = "true";
    return () => {
      delete window.__MAJESTIC_SHOWCASE_READY__;
      delete window.__MAJESTIC_SHOWCASE_RESTART__;
      delete document.documentElement.dataset.showcaseReady;
    };
  }, [restart]);

  useEffect(() => {
    if (!playing) return;
    startRef.current = performance.now() - elapsedRef.current / playbackRate;
    let frame = 0;
    const tick = (now: number) => {
      const next = Math.min(
        SHOWCASE_DURATION_MS,
        (now - startRef.current) * playbackRate,
      );
      elapsedRef.current = next;
      setElapsed(next);
      if (next >= SHOWCASE_DURATION_MS) {
        setPlaying(false);
        window.__MAJESTIC_SHOWCASE_COMPLETE__ = true;
        return;
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playbackRate, playing]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === " ") {
        event.preventDefault();
        setPlaying((value) => !value);
      }
      if (event.key.toLowerCase() === "r") restart();
      if (event.key === "Escape" && document.fullscreenElement)
        void document.exitFullscreen();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [restart]);

  const events = eventsAt(elapsed);
  const latest = events.at(-1);
  const closing = elapsed >= 99_000;
  const opening = elapsed < 6_000;
  const theme =
    options.theme === "both" ? (elapsed >= 82_000 ? "retro" : "metro") : options.theme;
  const activeBranches = branchMeta.filter((branch) =>
    events.some(
      (item) => item.type === "branch.created" && item.branch === branch.name,
    ),
  );
  const visibleBranches = activeBranches.length
    ? activeBranches
    : branchMeta.slice(0, 1);

  const seek = (value: number) => {
    elapsedRef.current = value;
    setElapsed(value);
    startRef.current = performance.now() - value / playbackRate;
  };

  return (
    <main
      className={`showcase showcase-${options.orientation} showcase-${theme} ${options.recording ? "is-recording" : ""}`}
      data-testid="showcase"
      data-orientation={options.orientation}
      data-theme={theme}
    >
      <header className="showcase-header">
        <img src="/logo.png" alt="Majestic" />
        <div className="showcase-repo">
          <span className="showcase-live" />{" "}
          <strong>{showcaseRepository.fullName}</strong>
          <small>FICTIONAL REPOSITORY · LIVE SHOWCASE</small>
        </div>
        <div className="showcase-phase">
          <small>NOW APPROACHING</small>
          <strong>{phaseAt(elapsed)}</strong>
        </div>
      </header>

      <section className="showcase-layout">
        <aside className="showcase-legend" aria-label="Active transit lines">
          <p className="showcase-kicker">NETWORK</p>
          {visibleBranches.map((branch) => (
            <div className="showcase-legend-row" key={branch.name}>
              <i style={{ background: branch.color }} />
              <span>
                <strong>{branch.short}</strong>
                <small>{branch.name}</small>
              </span>
            </div>
          ))}
          <div className="showcase-stat">
            <strong>{Math.min(7, visibleBranches.length)}</strong>
            <span>active trains</span>
          </div>
        </aside>

        <section className="showcase-map" aria-label="Animated repository transit map">
          <div className="city-grid" />
          {theme === "retro" ? (
            <RetroWorld failed={latest?.type === "checks.failed"} />
          ) : null}
          <div className="stage-labels">
            {stages.map((stage) => (
              <span key={stage}>{stage}</span>
            ))}
          </div>
          <div className="track-network">
            <BranchConnections
              branches={visibleBranches}
              elapsed={elapsed}
              theme={theme}
            />
            {visibleBranches.map((branch, index) => (
              <Track
                key={branch.name}
                branch={branch}
                index={index}
                elapsed={elapsed}
                events={events}
                theme={theme}
              />
            ))}
          </div>
          <div className="camera-caption">
            <span>●</span>
            {cameraLabel(events)}
          </div>
          {latest?.type === "checks.failed" ? (
            <div className="failure-flare">
              CHECK FAILED <span>signal holding</span>
            </div>
          ) : null}
          {latest?.type === "deployment.completed" ? (
            <div className="arrival-flare">PRODUCTION LIVE</div>
          ) : null}
        </section>

        <aside className="showcase-side">
          <section className="showcase-card selected-card">
            <p className="showcase-kicker">SELECTED TRAIN</p>
            <div className="train-number">
              {latest?.branch
                ? (branchMeta.find((item) => item.name === latest.branch)?.short ??
                  "EXPRESS")
                : "ORBIT"}
            </div>
            <strong>{latest?.title ?? "Network initializing"}</strong>
            <p>{latest?.detail ?? "Preparing the transit map"}</p>
            <div className={`signal signal-${latest?.status ?? "active"}`}>
              <i />
              {latest?.status ?? "active"}
            </div>
          </section>
          <section className="showcase-card feed-card">
            <p className="showcase-kicker">ACTIVITY FEED</p>
            <ol>
              {events
                .slice(-6)
                .reverse()
                .map((item) => (
                  <FeedItem key={item.id} event={item} />
                ))}
            </ol>
          </section>
        </aside>
      </section>

      <footer className="showcase-controls">
        <button
          type="button"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "Pause showcase" : "Resume showcase"}
        >
          {playing ? "Ⅱ PAUSE" : "▶ RESUME"}
        </button>
        <button type="button" onClick={restart}>
          ↻ RESTART
        </button>
        <label>
          <span>{formatTime(elapsed)} / 01:48</span>
          <input
            aria-label="Showcase timeline"
            type="range"
            min="0"
            max={SHOWCASE_DURATION_MS}
            value={elapsed}
            onChange={(event) => seek(Number(event.target.value))}
          />
        </label>
        <span className="showcase-mode">
          {options.orientation.toUpperCase()} · {theme.toUpperCase()}
        </span>
      </footer>

      {opening ? (
        <section className="showcase-overlay opening-card">
          <img src="/logo.png" alt="Majestic" />
          <h1>Watch your repository come alive.</h1>
          <p>{showcaseRepository.fullName}</p>
        </section>
      ) : null}
      {closing ? <ClosingCard /> : null}
    </main>
  );
}

function Track({
  branch,
  index,
  elapsed,
  events,
  theme,
}: {
  branch: (typeof branchMeta)[number];
  index: number;
  elapsed: number;
  events: ShowcaseEvent[];
  theme: string;
}) {
  const branchEvents = events.filter((item) => item.branch === branch.name);
  const createdAt =
    branchEvents.find((item) => item.type === "branch.created")?.atMs ?? 0;
  const x = Math.min(94, 4 + Math.max(0, elapsed - createdAt) / 760);
  const failed = branchEvents.at(-1)?.status === "failed";
  const merged = branchEvents.at(-1)?.type === "pull-request.merged";
  const mergeAt = showcaseTopology.find(
    (item) => item.branch === branch.name,
  )?.mergeAtMs;
  const retired = mergeAt !== undefined && elapsed > mergeAt + 2_400;
  return (
    <div
      className={`showcase-track ${failed ? "is-failed" : ""} ${merged ? "is-merged" : ""} ${retired ? "is-retired" : ""}`}
      style={
        { "--line": branch.color, "--delay": `${index * 80}ms` } as React.CSSProperties
      }
    >
      <span className="track-name">{branch.short}</span>
      <div className="rail">
        <i className="rail-glow" />
        <div
          className={`showcase-train ${theme === "retro" ? "pixel-train" : ""}`}
          style={{ left: `${x}%` }}
        >
          <b>{branch.short.slice(0, 3)}</b>
          {[0, 1, 2]
            .slice(
              0,
              Math.min(
                3,
                Math.max(
                  1,
                  branchEvents.filter((item) => item.type === "commit.pushed").length,
                ),
              ),
            )
            .map((car) => (
              <i key={car} />
            ))}
          {failed ? <em>!</em> : null}
        </div>
        {stages.map((stage, station) => (
          <span
            className="station"
            style={{ left: `${station * 15.5}%` }}
            key={stage}
          />
        ))}
      </div>
    </div>
  );
}

function BranchConnections({
  branches,
  elapsed,
  theme,
}: {
  branches: readonly (typeof branchMeta)[number][];
  elapsed: number;
  theme: string;
}) {
  const count = branches.length;
  const rowY = (name: string) => {
    const index = branches.findIndex((item) => item.name === name);
    return index < 0 ? undefined : ((index + 0.5) / count) * 100;
  };

  return (
    <div className="branch-connections" aria-hidden="true">
      {showcaseTopology.map((connection) => {
        const childY = rowY(connection.branch);
        const parentY = rowY(connection.parent);
        if (
          childY === undefined ||
          parentY === undefined ||
          elapsed < connection.forkAtMs
        )
          return null;
        const top = Math.min(childY, parentY);
        const height = Math.abs(childY - parentY);
        const progress = mergeProgress(elapsed, connection.mergeAtMs);
        const merging = progress > 0 && progress < 1;
        const merged = progress === 1;
        return (
          <div key={connection.branch}>
            <i
              className={`fork-connector ${childY < parentY ? "fork-up" : "fork-down"}`}
              style={
                {
                  "--fork-x": `${connection.forkX}%`,
                  "--top-y": `${top}%`,
                  "--link-height": `${height}%`,
                  "--branch-color": branches.find(
                    (item) => item.name === connection.branch,
                  )?.color,
                } as React.CSSProperties
              }
            />
            <span
              className="fork-junction"
              style={
                {
                  left: `${connection.forkX}%`,
                  top: `${parentY}%`,
                  "--branch-color": branches.find(
                    (item) => item.name === connection.branch,
                  )?.color,
                } as React.CSSProperties
              }
            />
            {connection.mergeAtMs !== undefined && elapsed >= connection.mergeAtMs ? (
              <>
                <i
                  className={`merge-connector ${merged ? "merge-complete" : ""}`}
                  style={
                    {
                      "--merge-x": `${connection.mergeX}%`,
                      "--top-y": `${top}%`,
                      "--link-height": `${height}%`,
                      "--branch-color": branches.find(
                        (item) => item.name === connection.branch,
                      )?.color,
                    } as React.CSSProperties
                  }
                />
                <span
                  className={`merge-junction ${merging ? "is-switching" : ""}`}
                  style={{ left: `${connection.mergeX + 10}%`, top: `${parentY}%` }}
                />
                {merging ? (
                  <span
                    className={`crossover-train ${theme === "retro" ? "pixel-crossover" : ""}`}
                    style={{
                      left: `${connection.mergeX + progress * 10}%`,
                      top: `${childY + (parentY - childY) * progress}%`,
                      background: branches.find(
                        (item) => item.name === connection.branch,
                      )?.color,
                    }}
                  >
                    {branches
                      .find((item) => item.name === connection.branch)
                      ?.short.slice(0, 3)}
                  </span>
                ) : null}
              </>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function FeedItem({ event }: { event: ShowcaseEvent }) {
  const contributor = showcaseContributors.find((item) => item.id === event.actor);
  return (
    <li className={`feed-${event.status ?? "active"}`}>
      <span className="feed-avatar" style={{ background: contributor?.color }}>
        {contributor?.initials ?? event.type.slice(0, 2).toUpperCase()}
      </span>
      <div>
        <strong>{event.title}</strong>
        <small>{event.detail}</small>
      </div>
    </li>
  );
}
function RetroWorld({ failed }: { failed: boolean }) {
  return (
    <div className="retro-world" aria-hidden="true">
      <div className="moon" />
      <div className="mountains" />
      <div className="water" />
      <div className="pixel-city">▥ ▦ ▥ ▤ ▦</div>
      {failed ? <div className="pixel-smoke">░▒▓</div> : null}
    </div>
  );
}
function ClosingCard() {
  return (
    <section className="showcase-overlay closing-card">
      <img src="/logo.png" alt="Majestic" />
      <p className="closing-subtitle">Live Git Activity Transit Map</p>
      <h1>Watch your repository come alive.</h1>
      <div className="closing-actions">
        <strong>Enter a public GitHub repository</strong>
        <span>View the live demo →</span>
      </div>
      <ul>
        <li>Public repositories only</li>
        <li>No account</li>
        <li>No API key</li>
        <li>No telemetry</li>
        <li>100% client-side</li>
      </ul>
    </section>
  );
}
function cameraLabel(events: ShowcaseEvent[]) {
  return (
    events.filter((item) => item.type === "camera.focus").at(-1)?.detail ??
    "Full network overview"
  );
}
function phaseAt(ms: number) {
  if (ms < 6_000) return "WELCOME";
  if (ms < 18_000) return "NETWORK FORMATION";
  if (ms < 35_000) return "DEVELOPMENT";
  if (ms < 53_000) return "CHECKS & RECOVERY";
  if (ms < 69_000) return "MERGE JUNCTION";
  if (ms < 82_000) return "RELEASE TERMINAL";
  if (ms < 99_000) return "PIXEL DISTRICT";
  return "PRODUCTION";
}
function formatTime(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}
