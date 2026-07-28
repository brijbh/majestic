import { useEffect, useRef, useState } from "react";
import * as PIXI from "pixi.js";
import { useAppStore } from "../state/app-store";
import type {
  ThemeName,
  TransitConnection,
  TransitLine,
  TransitMapModel,
  TransitStage,
  TransitTrain,
} from "../transit/model";

type Props = {
  model: TransitMapModel;
  theme: ThemeName;
  paused: boolean;
  speed: number;
};

const stageIcons: Record<TransitStage, string> = {
  start: "⌁",
  development: "</>",
  "pull-request": "{}",
  review: "☷",
  checks: "✓",
  merge: "⌘",
  release: "⚑",
  deploy: "↗",
};

const stageSubtitles: Record<TransitStage, string> = {
  start: "Branch Created",
  development: "Commits",
  "pull-request": "Opened",
  review: "In Progress",
  checks: "CI / Tests",
  merge: "Into Main",
  release: "Tagged",
  deploy: "Production",
};

export function TransitCanvas({ model, theme, paused, speed }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const selectTrain = useAppStore((state) => state.selectTrain);
  const [rendererError, setRendererError] = useState<string>();

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const app = new PIXI.Application();
    let destroyed = false;
    let initialized = false;
    let resizeObserver: ResizeObserver | undefined;
    setRendererError(undefined);

    void app
      .init({
        resizeTo: host,
        antialias: theme === "metro",
        backgroundAlpha: 0,
        autoDensity: true,
        resolution: Math.min(window.devicePixelRatio || 1, 1.5),
      })
      .then(() => {
        initialized = true;
        if (destroyed) {
          safelyDestroyApp(app);
          return;
        }
        host.appendChild(app.canvas);
        const handleContextLost = (event: Event) => {
          event.preventDefault();
          if (!destroyed) {
            setRendererError(
              "The browser lost the WebGL drawing context. Reload the page to restart the map.",
            );
          }
        };
        app.canvas.addEventListener("webglcontextlost", handleContextLost);
        const scene = new PIXI.Container();
        app.stage.addChild(scene);
        const resize = () => {
          app.renderer.resize(host.clientWidth, host.clientHeight);
        };
        resizeObserver = new ResizeObserver(resize);
        resizeObserver.observe(host);
        resize();
        let lastDraw = 0;
        const tick = () => {
          try {
            const now = performance.now();
            if (now - lastDraw < 66) return;
            lastDraw = now;
            drawScene(app, scene, model, theme, paused, speed, selectTrain);
          } catch (error) {
            const message =
              error instanceof Error ? error.message : "Unknown renderer error";
            console.error("[Git Transit] Renderer draw failed", error);
            if (!destroyed) setRendererError(message);
            app.ticker.remove(tick);
          }
        };
        app.ticker.add(tick);
        drawScene(app, scene, model, theme, paused, speed, selectTrain);
        app.canvas.addEventListener(
          "webglcontextrestored",
          () => {
            if (!destroyed) setRendererError(undefined);
          },
          { once: true },
        );
      })
      .catch((error: unknown) => {
        const message =
          error instanceof Error ? error.message : "PixiJS renderer could not start.";
        console.error("[Git Transit] Renderer initialization failed", error);
        setRendererError(message);
      });

    return () => {
      destroyed = true;
      resizeObserver?.disconnect();
      if (initialized) safelyDestroyApp(app);
    };
  }, [model, paused, selectTrain, speed, theme]);

  return (
    <div className="transit-canvas" ref={hostRef}>
      {rendererError ? (
        <div className="renderer-error" role="alert">
          <strong>Map renderer failed</strong>
          <span>{rendererError}</span>
        </div>
      ) : null}
    </div>
  );
}

function drawScene(
  app: PIXI.Application,
  scene: PIXI.Container,
  model: TransitMapModel,
  theme: ThemeName,
  paused: boolean,
  speed: number,
  selectTrain: (train?: TransitTrain) => void,
) {
  const width = app.screen.width;
  const height = app.screen.height;
  const time = paused ? 0 : performance.now() * 0.001 * speed;
  scene.removeChildren().forEach((child) => {
    child.destroy({ children: true });
  });

  const frame = {
    left: Math.max(110, width * 0.08),
    right: width - Math.max(70, width * 0.05),
    top: Math.max(118, height * 0.15),
    bottom: height - Math.max(84, height * 0.12),
  };
  const stageY = frame.top + 118;
  const routeHeight = frame.bottom - stageY;

  drawBackground(scene, width, height, theme, time);
  drawStageHeaders(scene, model, frame, theme);

  const visibleLines = model.lines.filter(
    (line) =>
      model.trains.some((train) => train.line === line.id) ||
      model.connections.some(
        (connection) =>
          connection.headLine === line.id || connection.baseLine === line.id,
      ),
  );
  const lines = visibleLines.length > 0 ? visibleLines : model.lines.slice(0, 5);
  const lineY = new Map<string, number>();
  lines.forEach((line, index) => {
    lineY.set(
      line.id,
      stageY + (routeHeight * (index + 0.5)) / Math.max(1, lines.length),
    );
  });

  for (const line of lines) {
    const y = lineY.get(line.id) ?? stageY;
    drawRoute(scene, line, y, model, frame, theme);
  }

  model.connections.slice(0, 8).forEach((connection, index) => {
    drawConnection(scene, connection, model, lineY, frame, theme, time, index);
  });

  for (const train of model.trains.slice(0, 14)) {
    const line = model.lines.find((item) => item.id === train.line) ?? model.lines[0];
    const y = lineY.get(train.line);
    if (!y) continue;
    drawTrain(scene, train, line, y, model, frame, theme, time, selectTrain);
  }
}

function drawConnection(
  scene: PIXI.Container,
  connection: TransitConnection,
  model: TransitMapModel,
  lineY: Map<string, number>,
  frame: { left: number; right: number; top: number; bottom: number },
  theme: ThemeName,
  time: number,
  index: number,
) {
  const headY = lineY.get(connection.headLine);
  const baseY = lineY.get(connection.baseLine);
  if (headY === undefined || baseY === undefined || headY === baseY) return;

  const width = frame.right - frame.left;
  const headLine = model.lines.find((line) => line.id === connection.headLine);
  const color = Number((headLine?.color ?? "#a5d6ff").replace("#", "0x"));
  const fork = {
    start: { x: frame.left + width * 0.04, y: baseY },
    control1: { x: frame.left + width * 0.1, y: baseY },
    control2: { x: frame.left + width * 0.16, y: headY },
    end: { x: frame.left + width * 0.24, y: headY },
  };

  const forkPath = new PIXI.Graphics();
  forkPath
    .moveTo(fork.start.x, fork.start.y)
    .bezierCurveTo(
      fork.control1.x,
      fork.control1.y,
      fork.control2.x,
      fork.control2.y,
      fork.end.x,
      fork.end.y,
    )
    .stroke({
      color,
      width: theme === "retro" ? 6 : 4,
      alpha: connection.state === "closed" ? 0.28 : 0.82,
    });
  scene.addChild(forkPath);
  drawJunction(scene, fork.start.x, fork.start.y, color, theme, false);

  const forkLabel = text(
    `#${connection.pullRequestNumber}  ${shortBranch(connection.headBranch)} → ${shortBranch(connection.baseBranch)}`,
    {
      fill: headLine?.color ?? "#a5d6ff",
      fontSize: theme === "retro" ? 12 : 11,
      fontWeight: "700",
    },
  );
  forkLabel.x = fork.end.x + 8;
  forkLabel.y = headY - 30 - (index % 2) * 14;
  scene.addChild(forkLabel);

  if (connection.state === "merged") {
    const merge = {
      start: { x: frame.left + width * 0.69, y: headY },
      control1: { x: frame.left + width * 0.75, y: headY },
      control2: { x: frame.left + width * 0.8, y: baseY },
      end: { x: frame.left + width * 0.87, y: baseY },
    };
    const returnPath = new PIXI.Graphics();
    returnPath
      .moveTo(merge.start.x, merge.start.y)
      .bezierCurveTo(
        merge.control1.x,
        merge.control1.y,
        merge.control2.x,
        merge.control2.y,
        merge.end.x,
        merge.end.y,
      )
      .stroke({
        color: 0x70f298,
        width: theme === "retro" ? 7 : 5,
        alpha: 0.92,
      });
    scene.addChild(returnPath);
    drawJunction(scene, merge.end.x, merge.end.y, 0x70f298, theme, true);
    const phase = (time * 0.22 + (connection.pullRequestNumber % 7) / 7) % 1;
    const point = cubicPoint(merge, phase);
    drawConnectionTrain(scene, point.x, point.y, color, theme);
  } else if (connection.state === "open") {
    const phase = (time * 0.18 + (connection.pullRequestNumber % 5) / 5) % 1;
    const point = cubicPoint(fork, phase);
    drawConnectionTrain(scene, point.x, point.y, color, theme);
  }
}

function drawJunction(
  scene: PIXI.Container,
  x: number,
  y: number,
  color: number,
  theme: ThemeName,
  active: boolean,
) {
  const junction = new PIXI.Graphics();
  if (theme === "retro") {
    junction
      .rect(x - 9, y - 9, 18, 18)
      .fill(0x06101d)
      .stroke({ color, width: active ? 4 : 3 });
  } else {
    junction
      .circle(x, y, 9)
      .fill(0x06101d)
      .stroke({ color, width: active ? 4 : 3 });
    junction.circle(x, y, active ? 17 : 14).stroke({
      color,
      width: 2,
      alpha: active ? 0.5 : 0.22,
    });
  }
  scene.addChild(junction);
}

function drawConnectionTrain(
  scene: PIXI.Container,
  x: number,
  y: number,
  color: number,
  theme: ThemeName,
) {
  const train = new PIXI.Graphics();
  if (theme === "retro") {
    train
      .rect(x - 12, y - 8, 24, 16)
      .fill(color)
      .stroke({ color: 0x06101d, width: 2 });
  } else {
    train
      .roundRect(x - 14, y - 8, 28, 16, 5)
      .fill(color)
      .stroke({
        color: 0xf0fbff,
        width: 1,
      });
  }
  scene.addChild(train);
}

function cubicPoint(
  curve: {
    start: { x: number; y: number };
    control1: { x: number; y: number };
    control2: { x: number; y: number };
    end: { x: number; y: number };
  },
  t: number,
) {
  const inverse = 1 - t;
  return {
    x:
      inverse ** 3 * curve.start.x +
      3 * inverse ** 2 * t * curve.control1.x +
      3 * inverse * t ** 2 * curve.control2.x +
      t ** 3 * curve.end.x,
    y:
      inverse ** 3 * curve.start.y +
      3 * inverse ** 2 * t * curve.control1.y +
      3 * inverse * t ** 2 * curve.control2.y +
      t ** 3 * curve.end.y,
  };
}

function shortBranch(branch: string) {
  const parts = branch.split("/");
  const label = parts.at(-1) ?? branch;
  return label.length > 18 ? `${label.slice(0, 17)}…` : label;
}

function drawBackground(
  scene: PIXI.Container,
  width: number,
  height: number,
  theme: ThemeName,
  time: number,
) {
  const bg = new PIXI.Graphics();
  bg.rect(0, 0, width, height).fill(theme === "metro" ? 0x030914 : 0x08211a);

  if (theme === "retro") {
    drawRetroTerrain(bg, width, height, time);
  } else {
    drawMetroGrid(bg, width, height);
  }
  scene.addChild(bg);
}

function drawMetroGrid(bg: PIXI.Graphics, width: number, height: number) {
  bg.rect(0, height * 0.72, width, height * 0.28).fill({
    color: 0x04101b,
    alpha: 0.45,
  });
  for (let x = 0; x < width; x += 42) {
    bg.moveTo(x, 0)
      .lineTo(x, height)
      .stroke({ color: 0x16425f, width: 1, alpha: 0.14 });
  }
  for (let y = 0; y < height; y += 42) {
    bg.moveTo(0, y).lineTo(width, y).stroke({ color: 0x16425f, width: 1, alpha: 0.1 });
  }
}

function drawRetroTerrain(
  bg: PIXI.Graphics,
  width: number,
  height: number,
  time: number,
) {
  for (let x = 0; x < width; x += 16) {
    for (let y = 0; y < height; y += 16) {
      const tone = (x / 16 + y / 16) % 2 === 0 ? 0x0c2b1f : 0x103525;
      bg.rect(x, y, 16, 16).fill({ color: tone, alpha: 0.92 });
    }
  }
  for (let i = 0; i < 52; i += 1) {
    const x = (i * 73) % width;
    const y = 108 + ((i * 41) % Math.max(120, height - 260));
    const color = i % 5 === 0 ? 0x246e65 : i % 3 === 0 ? 0x4b8a2f : 0x24551f;
    bg.rect(x, y, 10, 10).fill(color);
    bg.rect(x + 3, y - 6, 5, 6).fill(color);
  }
  bg.rect(0, height - 112, width, 112).fill({ color: 0x0a3444, alpha: 0.78 });
  for (let x = 0; x < width; x += 24) {
    const wave = Math.sin(time + x * 0.03) * 4;
    bg.rect(x, height - 92 + wave, 18, 3).fill(0x1d7e95);
  }
}

function drawStageHeaders(
  scene: PIXI.Container,
  model: TransitMapModel,
  frame: { left: number; right: number; top: number; bottom: number },
  theme: ThemeName,
) {
  const w = frame.right - frame.left;
  for (const station of model.stations) {
    const x = frame.left + w * station.x;
    const guide = new PIXI.Graphics();
    guide
      .moveTo(x, frame.top + 68)
      .lineTo(x, frame.bottom)
      .stroke({
        color: theme === "metro" ? 0x335a76 : 0xf5cf61,
        width: theme === "metro" ? 1 : 2,
        alpha: theme === "metro" ? 0.32 : 0.5,
      });
    scene.addChild(guide);

    const title = text(station.label.toUpperCase(), {
      fill: theme === "metro" ? "#ffe77a" : "#ffd957",
      fontSize: 15,
      fontFamily: theme === "retro" ? "Consolas, monospace" : "Segoe UI, sans-serif",
      fontWeight: "700",
    });
    title.anchor.set(0.5, 0);
    title.x = x;
    title.y = frame.top;
    scene.addChild(title);

    const subtitle = text(stageSubtitles[station.id], {
      fill: theme === "metro" ? "#9daabd" : "#f5df9d",
      fontSize: 13,
    });
    subtitle.anchor.set(0.5, 0);
    subtitle.x = x;
    subtitle.y = frame.top + 24;
    scene.addChild(subtitle);

    const icon = new PIXI.Graphics();
    icon.circle(x, frame.top + 58, 18).stroke({
      color: stationColor(station.id),
      width: 3,
      alpha: 0.95,
    });
    scene.addChild(icon);
    const iconText = text(stageIcons[station.id], {
      fill: `#${stationColor(station.id).toString(16).padStart(6, "0")}`,
      fontSize: 17,
      fontWeight: "700",
    });
    iconText.anchor.set(0.5);
    iconText.x = x;
    iconText.y = frame.top + 58;
    scene.addChild(iconText);
  }
}

function drawRoute(
  scene: PIXI.Container,
  line: TransitLine,
  y: number,
  model: TransitMapModel,
  frame: { left: number; right: number; top: number; bottom: number },
  theme: ThemeName,
) {
  const w = frame.right - frame.left;
  const path = new PIXI.Graphics();
  const points = model.stations.map((station) => ({
    x: frame.left + w * station.x,
    y,
  }));
  path.moveTo(points[0].x, y);
  for (let i = 1; i < points.length; i += 1) {
    const point = points[i];
    path.lineTo(point.x, point.y);
  }
  path.stroke({
    color: Number(line.color.replace("#", "0x")),
    width: theme === "retro" ? 8 : 6,
    alpha: 0.95,
  });
  path.stroke({
    color: Number(line.color.replace("#", "0x")),
    width: theme === "retro" ? 14 : 20,
    alpha: theme === "metro" ? 0.18 : 0.08,
  });
  scene.addChild(path);

  const labelBox = new PIXI.Graphics();
  const labelText = lineLabel(line.id);
  const labelWidth = Math.min(92, Math.max(70, labelText.length * 9 + 24));
  labelBox
    .roundRect(
      frame.left - labelWidth - 16,
      y - 24,
      labelWidth,
      42,
      theme === "retro" ? 0 : 6,
    )
    .fill({ color: 0x06101d, alpha: 0.84 })
    .stroke({ color: Number(line.color.replace("#", "0x")), width: 2 });
  scene.addChild(labelBox);
  const label = text(labelText, {
    fill: line.color,
    fontSize: 14,
    fontWeight: "700",
  });
  label.anchor.set(0.5);
  label.x = frame.left - 16 - labelWidth / 2;
  label.y = y - 2;
  scene.addChild(label);

  for (const point of points) {
    const station = new PIXI.Graphics();
    if (theme === "retro") {
      station
        .rect(point.x - 11, y - 11, 22, 22)
        .fill(0x06101d)
        .stroke({
          color: 0xfff0bf,
          width: 3,
        });
    } else {
      station.circle(point.x, y, 11).fill(0x05101a).stroke({
        color: 0xf3f7ff,
        width: 3,
      });
      station.circle(point.x, y, 20).stroke({
        color: Number(line.color.replace("#", "0x")),
        width: 1,
        alpha: 0.16,
      });
    }
    scene.addChild(station);
  }
}

function drawTrain(
  scene: PIXI.Container,
  train: TransitTrain,
  line: TransitLine,
  y: number,
  model: TransitMapModel,
  frame: { left: number; right: number; top: number; bottom: number },
  theme: ThemeName,
  time: number,
  selectTrain: (train?: TransitTrain) => void,
) {
  const w = frame.right - frame.left;
  const stage = model.stations.find((station) => station.id === train.stage);
  const base = stage ? stage.x : train.progress;
  const statusMotion =
    train.status === "moving" || train.status === "waiting"
      ? Math.sin(time * 2) * 0.012
      : 0;
  const x = frame.left + w * Math.min(0.98, Math.max(0.02, base + statusMotion));
  const body = new PIXI.Graphics();
  body.eventMode = "static";
  body.cursor = "pointer";
  body.on("pointertap", () => selectTrain(train));
  const color = statusColor(train.status, line.color);

  if (theme === "retro") {
    body
      .rect(x - 42, y - 18, 72, 28)
      .fill(color)
      .stroke({ color: 0x06101d, width: 3 });
    body.rect(x - 34, y - 11, 12, 8).fill(0x041019);
    body.rect(x - 15, y - 11, 12, 8).fill(0x041019);
    body.rect(x + 4, y - 11, 12, 8).fill(0x041019);
    body.rect(x - 30, y + 10, 9, 5).fill(0xf8f1d8);
    body.rect(x + 12, y + 10, 9, 5).fill(0xf8f1d8);
  } else {
    body
      .roundRect(x - 48, y - 16, 88, 28, 8)
      .fill(color)
      .stroke({
        color: 0xeef8ff,
        width: 1,
        alpha: 0.82,
      });
    body.roundRect(x - 36, y - 9, 16, 8, 2).fill(0x06101d);
    body.roundRect(x - 15, y - 9, 16, 8, 2).fill(0x06101d);
    body.roundRect(x + 6, y - 9, 16, 8, 2).fill(0x06101d);
  }
  scene.addChild(body);

  if (train.pullRequestNumber) {
    const badge = text(`#${train.pullRequestNumber}`, {
      fill: "#fff7d6",
      fontSize: 13,
      fontWeight: "700",
    });
    badge.x = x + 48;
    badge.y = y - 32;
    scene.addChild(badge);
  }
}

function text(label: string, style: Partial<PIXI.TextStyleOptions>) {
  return new PIXI.Text({
    text: label,
    style: {
      fill: "#f0f6fc",
      fontSize: 14,
      fontFamily: "Segoe UI, sans-serif",
      ...style,
    },
  });
}

function lineLabel(line: TransitLine["id"]) {
  if (line === "feature") return "feature/";
  if (line === "development") return "develop";
  if (line === "release") return "release/";
  if (line === "hotfix") return "hotfix/";
  return line;
}

function stationColor(stage: TransitStage) {
  if (stage === "checks") return 0x6bdc49;
  if (stage === "review") return 0xffaa22;
  if (stage === "pull-request") return 0xc153ff;
  if (stage === "merge") return 0x36d6e8;
  if (stage === "release") return 0x91ea40;
  if (stage === "deploy") return 0xff5b5b;
  return 0x59c8ff;
}

function statusColor(status: TransitTrain["status"], fallback: string) {
  if (status === "failed" || status === "blocked") return 0xff4d4d;
  if (status === "approved" || status === "deployed") return 0x82e84a;
  if (status === "merged" || status === "released") return 0xffc13b;
  return Number(fallback.replace("#", "0x"));
}

function safelyDestroyApp(app: PIXI.Application) {
  try {
    app.destroy(true, { children: true, texture: true });
  } catch (error) {
    console.warn("[Git Transit] PixiJS cleanup skipped after init race", error);
  }
}
