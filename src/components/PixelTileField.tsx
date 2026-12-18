"use client";

import React, { useEffect, useRef } from "react";

const BAYER_4X4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function hash2d(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function valueNoise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = smoothstep(0, 1, x - ix);
  const fy = smoothstep(0, 1, y - iy);
  const v00 = hash2d(ix, iy) * (1 - fx) + hash2d(ix + 1, iy) * fx;
  const v01 = hash2d(ix, iy + 1) * (1 - fx) + hash2d(ix + 1, iy + 1) * fx;
  return v00 * (1 - fy) + v01 * fy;
}

function computeTileIntensity(
  x: number,
  y: number,
  width: number,
  height: number,
  rects: { left: number; top: number; right: number; bottom: number }[]
) {
  const lx = x / Math.max(1, width);
  let u = smoothstep(0.42, 0.95, lx) * 0.7 + (1 - smoothstep(0, 0.18, lx)) * 0.14;
  u += (valueNoise(x / 180, y / 180) - 0.5) * 0.27 + (valueNoise(x / 75, y / 75) - 0.5) * 0.11;
  u *= 1 - smoothstep(height * 0.52, height, y) * 0.85;

  for (const r of rects) {
    const dist = Math.hypot(
      Math.max(r.left - x, 0, x - r.right),
      Math.max(r.top - y, 0, y - r.bottom)
    );
    u *= smoothstep(40, 190, dist);
  }
  return Math.max(0, u);
}

/**
 * Exact 14px-grid (12x12px square) Bayer-dithered canvas tile field
 * matching my.bipsms.com's HeroTileField.
 */
export function HeroTileCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !parent || !ctx) return;

    const probe = document.createElement("span");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.pointerEvents = "none";
    parent.append(probe);

    const resolveColor = (cssColor: string, fallback: string) => {
      probe.style.color = "";
      probe.style.color = cssColor;
      const computed = getComputedStyle(probe).color;
      return computed && computed !== "rgba(0, 0, 0, 0)" ? computed : fallback;
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999, active: false, strength: 0 };
    let rafId = 0;

    let cachedW = 0;
    let cachedH = 0;
    let cachedXOffset = 0;
    let cachedCols = 0;
    let isDarkTheme = true;
    let baseColors: string[] = [];
    let rampColors: string[] = [];
    let staticLevels: number[] = [];
    let tilePops: Float32Array = new Float32Array(0);

    const rebuildCache = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (!w || !h) return;

      cachedW = w;
      cachedH = h;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      isDarkTheme = document.documentElement.classList.contains("dark");
      baseColors = [
        resolveColor(
          `color-mix(in srgb, var(--foreground) ${isDarkTheme ? 3 : 2}%, var(--background))`,
          isDarkTheme ? "#111111" : "#f5f5f5"
        ),
        resolveColor(
          `color-mix(in srgb, var(--foreground) ${isDarkTheme ? 5 : 4}%, var(--background))`,
          isDarkTheme ? "#161616" : "#efefef"
        ),
      ];
      rampColors = [
        ...[10, 18, 28, 40, 55, 72, 100].map((pct) =>
          resolveColor(
            `color-mix(in srgb, var(--primary) ${pct}%, var(--background))`,
            isDarkTheme ? "#404040" : "#d4d4d4"
          )
        ),
        resolveColor(
          `color-mix(in srgb, var(--primary) 72%, ${isDarkTheme ? "white" : "black"})`,
          isDarkTheme ? "#ffffff" : "#000000"
        ),
      ];

      const clearanceRects: { left: number; top: number; right: number; bottom: number }[] = [];
      parent
        .querySelectorAll("[data-hero-content] h1, [data-hero-content] p, [data-hero-content] .mk-hero-buttons")
        .forEach((el) => {
          const r = el.getBoundingClientRect();
          clearanceRects.push({
            left: r.left - rect.left,
            top: r.top - rect.top,
            right: r.right - rect.left,
            bottom: r.bottom - rect.top,
          });
        });

      const container = parent.querySelector(".mk-container")?.getBoundingClientRect();
      cachedXOffset = container ? Math.round(container.left - rect.left) % 14 : 0;
      cachedCols = Math.ceil((w - cachedXOffset) / 14) + 1;

      staticLevels = [];
      for (let row = 0, ty = 0; ty < h; row++, ty += 14) {
        for (let col = 0, tx = cachedXOffset - 14; col < cachedCols; col++, tx += 14) {
          const s = computeTileIntensity(tx + 7, ty + 7, w, h, clearanceRects);
          const level = Math.max(
            0,
            Math.min(8, Math.floor(s * 8 + BAYER_4X4[(row % 4) * 4 + (col % 4)] / 16))
          );
          staticLevels.push(level);
        }
      }
      tilePops = new Float32Array(staticLevels.length);
    };

    const render = () => {
      if (!cachedW || !cachedH) return false;
      ctx.clearRect(0, 0, cachedW, cachedH);

      const radius = 58;
      const popped: { tx: number; ty: number; pop: number; baseLevel: number }[] = [];
      let idx = 0;
      let animating = false;

      for (let row = 0, ty = 0; ty < cachedH; row++, ty += 14) {
        for (let col = 0, tx = cachedXOffset - 14; col < cachedCols; col++, tx += 14) {
          const i = idx++;
          const baseLevel = staticLevels[i] ?? 0;

          let targetPop = 0;
          if (pointer.strength > 0.02) {
            const dx = tx + 7 - pointer.x;
            const dy = ty + 7 - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < radius) {
              targetPop = smoothstep(radius, 0, dist) * pointer.strength;
            }
          }

          let pop = tilePops[i] ?? 0;
          if (reducedMotion) {
            pop = targetPop;
          } else {
            const rate = targetPop > pop ? 0.52 : 0.2;
            pop += (targetPop - pop) * rate;
            if (Math.abs(targetPop - pop) < 0.01) {
              pop = targetPop;
            } else {
              animating = true;
            }
          }
          tilePops[i] = pop;

          if (pop > 0.04) {
            popped.push({ tx, ty, pop, baseLevel });
            continue;
          }

          ctx.fillStyle = baseLevel > 0 ? rampColors[baseLevel - 1] : baseColors[(row + col) % 2];
          ctx.fillRect(tx + 1, ty + 1, 12, 12);
        }
      }

      // Draw popped tiles in a second pass so they lift above neighboring tiles
      for (const item of popped) {
        const { tx, ty, pop, baseLevel } = item;
        const heat = Math.pow(pop, 1.5) * 0.15;
        const extra = pop * 1.2;
        const size = 12 + extra;
        const offset = 1 - extra / 2;

        const boostedLevel = Math.min(8, Math.max(baseLevel, Math.round(heat * 7)));
        ctx.fillStyle = boostedLevel > 0 ? rampColors[boostedLevel - 1] : baseColors[1];

        ctx.save();
        if (pop > 0.35) {
          ctx.shadowColor = isDarkTheme ? "rgba(33, 196, 93, 0.12)" : "rgba(33, 196, 93, 0.08)";
          ctx.shadowBlur = 3 * pop;
        }
        ctx.fillRect(tx + offset, ty + offset, size, size);

        if (pop > 0.25) {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = isDarkTheme
            ? `rgba(33, 196, 93, ${Math.min(0.28, pop * 0.3)})`
            : `rgba(21, 126, 60, ${Math.min(0.24, pop * 0.26)})`;
          ctx.lineWidth = 1;
          ctx.strokeRect(tx + offset + 0.5, ty + offset + 0.5, size - 1, size - 1);
        }
        ctx.restore();
      }

      return animating;
    };

    const tick = () => {
      rafId = 0;
      const target = pointer.active ? 1 : 0;

      pointer.x = pointer.targetX;
      pointer.y = pointer.targetY;

      if (reducedMotion) {
        pointer.strength = target;
        render();
        return;
      }

      pointer.strength += (target - pointer.strength) * (pointer.active ? 0.45 : 0.18);
      if (Math.abs(target - pointer.strength) < 0.01) pointer.strength = target;

      const tilesAnimating = render();

      if (pointer.strength !== target || tilesAnimating) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        if (!pointer.active) {
          pointer.x = x;
          pointer.y = y;
        }
        pointer.targetX = x;
        pointer.targetY = y;
        pointer.active = true;
        scheduleTick();
      } else if (pointer.active) {
        pointer.active = false;
        scheduleTick();
      }
    };

    const handleMouseLeave = () => {
      pointer.active = false;
      scheduleTick();
    };

    const handleRedraw = () => {
      rebuildCache();
      render();
    };

    handleRedraw();

    const ro = new ResizeObserver(handleRedraw);
    ro.observe(parent);

    const mo = new MutationObserver(handleRedraw);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      probe.remove();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}

interface PixelTileFieldProps {
  rows?: number;
  cols?: number;
  variant?: "hero" | "banner" | "corner";
  className?: string;
}

export function PixelTileField({
  rows = 10,
  cols = 44,
  variant = "banner",
  className = "",
}: PixelTileFieldProps) {
  const cells: { key: string; opacity: number }[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const xRatio = c / Math.max(1, cols - 1);
      const hash = Math.abs(Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;
      const bayer = BAYER_4X4[(r % 4) * 4 + (c % 4)] / 16;

      let opacity = 0;
      if (variant === "banner") {
        const base = 0.04 + hash * 0.04;
        const rightWave = Math.pow(Math.max(0, (xRatio - 0.35) / 0.65), 1.45);
        opacity = Math.min(0.88, base + rightWave * (0.2 + bayer * 0.65));
      } else {
        const dist = 1 - xRatio + r / Math.max(1, rows - 1);
        if (dist < 0.85 && hash < 0.65) {
          opacity = Math.min(0.28, (0.85 - dist) * 0.35 * (0.4 + hash));
        }
      }

      cells.push({
        key: `${r}-${c}`,
        opacity: Number(opacity.toFixed(3)),
      });
    }
  }

  return (
    <div aria-hidden="true" className={`pointer-events-none select-none overflow-hidden ${className}`}>
      <div
        className="grid h-full w-full justify-end gap-[2px]"
        style={{
          gridTemplateColumns: `repeat(${cols}, 12px)`,
          gridTemplateRows: `repeat(${rows}, 12px)`,
        }}
      >
        {cells.map((cell) => (
          <div
            key={cell.key}
            className="h-3 w-3 rounded-[1px] bg-foreground"
            style={{ opacity: cell.opacity }}
          />
        ))}
      </div>
    </div>
  );
}

export function SidePixelFlanks() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 left-[calc(50%-560px-118px)] hidden h-24 w-[112px] overflow-hidden opacity-75 xl:block"
      >
        <PixelTileField rows={7} cols={8} variant="corner" className="h-full w-full scale-x-[-1]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-[calc(50%-560px-118px)] hidden h-24 w-[112px] overflow-hidden opacity-75 xl:block"
      >
        <PixelTileField rows={7} cols={8} variant="corner" className="h-full w-full" />
      </div>
    </>
  );
}
