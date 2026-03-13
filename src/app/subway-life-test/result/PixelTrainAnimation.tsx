"use client";

import { useEffect, useRef } from "react";

interface Props {
  lineColor: string;
  typeCode: string;
}

const CHAR_ICON: Record<string, string> = {
  "TYPE-A": "/pixel-icons/dancing-man.svg",
  "TYPE-B": "/pixel-icons/book.svg",
  "TYPE-C": "/pixel-icons/noodles.svg",
  "TYPE-D": "/pixel-icons/electric-guitar.svg",
  "TYPE-E": "/pixel-icons/sakura-tree.svg",
  "TYPE-F": "/pixel-icons/house.svg",
  "TYPE-G": "/pixel-icons/users.svg",
  "TYPE-H": "/pixel-icons/clock.svg",
};

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}
function darken(hex: string, f = 0.65) {
  const { r, g, b } = hexToRgb(hex);
  return `rgb(${Math.floor(r * f)},${Math.floor(g * f)},${Math.floor(b * f)})`;
}
function alpha(hex: string, a: number) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function drawScene(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  lineColor: string,
  trainX: number,
  charImg: HTMLImageElement | null,
) {
  const GROUND = Math.floor(H * 0.72);
  const TRACK_TOP = GROUND + 6;
  const TRAIN_H = 44;
  const TRAIN_W = 152;
  const TRAIN_Y = TRACK_TOP - TRAIN_H;

  /* ── sky ── */
  ctx.fillStyle = "#87ceeb";
  ctx.fillRect(0, 0, W, GROUND);

  ctx.fillStyle = "rgba(255,255,255,0.13)";
  for (let y = 6; y < GROUND; y += 22) {
    ctx.fillRect(0, y, W, 3);
  }

  /* ── buildings ── */
  const buildings = [
    { rx: 0.03, rw: 0.07, rh: 0.48 },
    { rx: 0.12, rw: 0.05, rh: 0.62 },
    { rx: 0.19, rw: 0.09, rh: 0.36 },
    { rx: 0.30, rw: 0.05, rh: 0.52 },
    { rx: 0.52, rw: 0.08, rh: 0.57 },
    { rx: 0.62, rw: 0.06, rh: 0.42 },
    { rx: 0.70, rw: 0.11, rh: 0.68 },
    { rx: 0.83, rw: 0.07, rh: 0.44 },
    { rx: 0.92, rw: 0.06, rh: 0.55 },
  ];

  buildings.forEach(({ rx, rw, rh }) => {
    const bx = rx * W;
    const bw = rw * W;
    const bh = rh * GROUND;
    const by = GROUND - bh;

    ctx.fillStyle = alpha(lineColor, 0.35);
    ctx.fillRect(bx, by, bw, bh);

    ctx.fillStyle = alpha(lineColor, 0.65);
    ctx.fillRect(bx, by, 2, bh);
    ctx.fillRect(bx + bw - 2, by, 2, bh);
    ctx.fillRect(bx, by, bw, 2);

    ctx.fillStyle = "rgba(255,255,180,0.65)";
    for (let wy = by + 7; wy < GROUND - 8; wy += 11) {
      for (let wx = bx + 4; wx < bx + bw - 4; wx += 9) {
        ctx.fillRect(wx, wy, 5, 6);
      }
    }
  });

  /* ── ground ── */
  ctx.fillStyle = "#4aa02c";
  ctx.fillRect(0, GROUND, W, 3);
  ctx.fillStyle = "#5dbc39";
  ctx.fillRect(0, GROUND + 3, W, 8);
  ctx.fillStyle = "#8b6914";
  ctx.fillRect(0, GROUND + 11, W, H - GROUND - 11);

  /* ── sleepers ── */
  ctx.fillStyle = "#6b4a1e";
  for (let tx = 0; tx < W; tx += 18) {
    ctx.fillRect(tx, TRACK_TOP + 2, 12, 12);
  }

  /* ── rails ── */
  ctx.fillStyle = "#999";
  ctx.fillRect(0, TRACK_TOP, W, 3);
  ctx.fillStyle = "#777";
  ctx.fillRect(0, TRACK_TOP + 8, W, 3);

  /* ── train ── */
  const tx = Math.round(trainX);
  const ty = TRAIN_Y;

  // body
  ctx.fillStyle = lineColor;
  ctx.fillRect(tx, ty, TRAIN_W, TRAIN_H);

  // top white stripe
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.fillRect(tx + 4, ty + 3, TRAIN_W - 22, 5);

  // nose (right)
  ctx.fillStyle = darken(lineColor);
  ctx.fillRect(tx + TRAIN_W - 18, ty, 18, TRAIN_H);
  ctx.fillStyle = darken(lineColor, 0.5);
  ctx.fillRect(tx + TRAIN_W - 8, ty + 6, 8, TRAIN_H - 12);

  // headlight
  ctx.fillStyle = "#fffaaa";
  ctx.fillRect(tx + TRAIN_W - 5, ty + TRAIN_H / 2 - 4, 4, 8);

  // windows (4 panes)
  const winY = ty + 9;
  const winH = 18;
  const winPositions = [10, 38, 66, 94];
  winPositions.forEach((wx) => {
    ctx.fillStyle = "#b8dff0";
    ctx.fillRect(tx + wx, winY, 22, winH);
    ctx.fillStyle = darken(lineColor, 0.8);
    ctx.fillRect(tx + wx, winY, 22, 2); // top frame
    ctx.fillRect(tx + wx, winY, 2, winH); // left frame
  });

  // character in 2nd window
  const cWinX = tx + 38;
  const cWinY = winY + 2;
  if (charImg && charImg.complete && charImg.naturalWidth > 0) {
    ctx.drawImage(charImg, cWinX + 2, cWinY + 1, 18, 14);
  } else {
    // fallback pixel person
    ctx.fillStyle = "#ffce89";
    ctx.fillRect(cWinX + 7, cWinY + 1, 8, 7);
    ctx.fillStyle = "#333";
    ctx.fillRect(cWinX + 7, cWinY + 1, 8, 3);
    ctx.fillStyle = lineColor;
    ctx.fillRect(cWinX + 5, cWinY + 8, 12, 5);
  }

  // undercarriage
  ctx.fillStyle = darken(lineColor, 0.75);
  ctx.fillRect(tx + 4, ty + TRAIN_H - 3, TRAIN_W - 22, 5);

  // wheels
  ctx.fillStyle = "#222";
  const wheelY = ty + TRAIN_H + 1;
  [[tx + 14, 14], [tx + TRAIN_W - 42, 14]].forEach(([wx, ww]) => {
    ctx.fillRect(wx, wheelY, ww, 8);
    ctx.fillStyle = "#555";
    ctx.fillRect(wx + 3, wheelY, ww - 6, 4);
    ctx.fillStyle = "#222";
  });
}

export function PixelTrainAnimation({ lineColor, typeCode }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const safeCtx: CanvasRenderingContext2D = ctx;

    const W = 400;
    const H = 180;
    canvas.width = W;
    canvas.height = H;

    let animId: number;
    let trainX = -160;

    const charImg = new Image();
    charImg.src = CHAR_ICON[typeCode] ?? "/pixel-icons/star.svg";

    function loop() {
      safeCtx.clearRect(0, 0, W, H);
      drawScene(safeCtx, W, H, lineColor, trainX, charImg.complete ? charImg : null);
      trainX += 2;
      if (trainX > W + 20) trainX = -160;
      animId = requestAnimationFrame(loop);
    }

    charImg.onload = () => {
      cancelAnimationFrame(animId);
      loop();
    };
    // start immediately (charImg may already be cached)
    loop();

    return () => cancelAnimationFrame(animId);
  }, [lineColor, typeCode]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full"
      style={{ imageRendering: "pixelated", display: "block" }}
    />
  );
}
