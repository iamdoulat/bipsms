import React from "react";
import { PennantBadge } from "./PennantBadge";
import { PixelTileField } from "./PixelTileField";

const FRINGE_COLS = 12;
const FRINGE_ROWS = 16;
const FRINGE_STEP = 14;
const FRINGE_TILE = 12;

function noise(x: number, y: number) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

const FRINGE_CELLS = Array.from({ length: FRINGE_ROWS * FRINGE_COLS }, (_, i) => {
  const col = i % FRINGE_COLS;
  const row = Math.floor(i / FRINGE_COLS);
  const xFalloff = Math.pow(Math.max(0, 1 - col / FRINGE_COLS), 1.65);
  const yCenter = Math.abs(row / Math.max(1, FRINGE_ROWS - 1) - 0.5) * 2;
  const yFalloff = 1 - Math.pow(yCenter, 1.8) * 0.55;
  const density = 0.78 * xFalloff * yFalloff;
  if (noise(col + 11, row + 5) >= density) return null;
  return { col, row, strong: noise(row + 3, col + 17) < 0.35 };
}).filter((cell): cell is { col: number; row: number; strong: boolean } => cell !== null);

function BannerFringe({ side }: { side: "start" | "end" }) {
  const width = FRINGE_COLS * FRINGE_STEP;
  const height = FRINGE_ROWS * FRINGE_STEP;
  return (
    <svg
      className={`mk-banner-fringe mk-banner-fringe-${side}`}
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMinYMid slice"
    >
      {FRINGE_CELLS.map(({ col, row, strong }) => (
        <rect
          key={`${col}-${row}`}
          x={(side === "end" ? col : FRINGE_COLS - 1 - col) * FRINGE_STEP}
          y={row * FRINGE_STEP}
          width={FRINGE_TILE}
          height={FRINGE_TILE}
          rx={1}
          fillOpacity={strong ? 0.9 : 0.45}
        />
      ))}
    </svg>
  );
}

interface SectionHeadProps {
  eyebrow?: string;
  title?: string;
  sub?: string;
  align?: "left" | "center";
  variant?: "pennant" | "banner";
  fringe?: boolean | "start" | "end";
  className?: string;
  /** Heading level for the title. Use "h1" for page heroes. */
  as?: "h1" | "h2";
}

export function SectionHead({
  eyebrow,
  title,
  sub,
  align = "left",
  variant = "pennant",
  fringe = true,
  className = "mb-10",
  as: Heading = "h2",
}: SectionHeadProps) {
  if (!eyebrow && !title && !sub) return null;
  const centered = align === "center";

  if (variant === "pennant") {
    return (
      <div
        className={`mk-heading mk-section-head ${className}`}
        data-align={centered ? "center" : "left"}
      >
        {(fringe === true || fringe === "start") && <BannerFringe side="start" />}
        {(fringe === true || fringe === "end") && <BannerFringe side="end" />}
        <div className={`mk-heading-copy ${centered ? "mx-auto text-center" : "text-start"}`}>
          {eyebrow && <PennantBadge label={eyebrow} className="" />}
          {title && (
            <Heading
              className={`${eyebrow ? "mt-5" : ""} tracking-display text-[clamp(26px,3.6vw,40px)] leading-[1.1] font-bold`}
            >
              {title}
            </Heading>
          )}
          {sub && (
            <p className="mt-3 text-[16px] leading-relaxed text-muted-foreground">{sub}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mk-banner mk-section-head ${className}`}
      data-align={centered ? "center" : "left"}
    >
      <div className="mk-banner-band">
        <span className="mk-banner-stripes" aria-hidden="true" />
        <PixelTileField
          rows={14}
          cols={82}
          variant="banner"
          className="mk-tile-field absolute inset-0"
        />
        {eyebrow && <PennantBadge label={eyebrow} className="" />}
        <BannerFringe side="start" />
        <BannerFringe side="end" />
        <div
          className={`mk-banner-copy ${centered ? "mx-auto text-center" : "text-start"}`}
        >
          {title && (
            <Heading className="tracking-display text-[clamp(26px,3.6vw,40px)] leading-[1.1] font-bold">
              {title}
            </Heading>
          )}
          {sub && <p className="mk-banner-sub mt-3 text-[16px] leading-relaxed">{sub}</p>}
        </div>
      </div>
    </div>
  );
}
