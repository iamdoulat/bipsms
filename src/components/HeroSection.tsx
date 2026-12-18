"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCheck,
  ChevronRight,
  GitBranch,
  Megaphone,
  MessageSquare,
  MoreVertical,
  MousePointerClick,
  Paperclip,
  Pin,
  Reply,
  Search,
  Send,
  Smile,
  Sparkles,
  Tag,
  User,
} from "lucide-react";
import { COPY, EXTERNAL_LINKS } from "@/lib/site-data";
import { useApp } from "./AppProvider";
import { HeroTileCanvas } from "./PixelTileField";

type PreviewTab = "campaigns" | "flows" | "messenger";

// Exact 120x47 world map bitmap from my.bipsms.com
const WORLD_MAP = {
  step: 3,
  top: 84,
  cols: 120,
  rows: 47,
  data: "AAAAAf4P+AAAAAAAAAAAAAAAD+P//ADQAAAYAAAAAAAZL8f/+AAAACADgAAAAAAYvsB/+AAAAgH/9BAAA8ADy/g/4AAMADf///+Ah////64/gAB/z/f/////A////7wcBgDv///////+B///+DAMAAPf//////9cAIP/+DoAACLP/////+BAAAD//j8AACCf/////4DAAAB//7+AAF////////CAAAAf//wAAB////////AAAAAf//wAAB/9e////9AAAAAf//gAAF34d////5AAAAAf/+AAAHBz+///9gAAAAAf/+AAAHCX+///+iAAAAAP/8AAAD4A////8MAAAAAH/4AAAH+Y////+QAAAAAB8IAAAP/+9///+AAAAAAA8AAAAf//+P//8AAAAAAAYEAAAf//fx/fwAAAAAAAcggAAf//Pg8egAAAAAAAHgAAA///vA4fCAAAAAAAAwAAA///8AYHAAAAAAAAAR0AAf//+AYBAAAAAAAAAD8AAP//+AAABAAAAAAAAD/gAEP/8AAIMAAAAAAAAD/gAAH/4AAG4AAAAAAAAH/4AAH/wAACaIAAAAAAAH/+AAD/gAACAHAAAAAAAH//AAD/gAAAwDgAAAAAAD//AAD/gAAAAAAAAAAAAB/+AAD/yAAAAZAAAAAAAA/+AAD/mAAAB9gAAAAAAAf+AAD/EAAAD/gAAAAAAAf8AAB/MAAAP/wAAAAAAA/wAAB+AAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/gAAA8AAAAH/4AAAAAAA/AAAAgAAAAEDwAAAAAAB+AAAAAAAAAABwCAAAAAB4AAAAAAAAAAAACAAAAAAwAAAAAAAAAAAAEAAAAABwAAAAAAAAAAAAIAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
};

const MAP_WIDTH = 720;
const MAP_HEIGHT = 282;
const ORIGIN: [number, number] = [-98, 39];

function project([lon, lat]: [number, number]): [number, number] {
  return [
    ((lon + 180) / 360) * MAP_WIDTH,
    ((WORLD_MAP.top - lat) / (WORLD_MAP.rows * WORLD_MAP.step)) * MAP_HEIGHT,
  ];
}

function decodeLandPoints(): [number, number][] {
  if (typeof atob === "undefined") return [];
  const raw = atob(WORLD_MAP.data);
  const pts: [number, number][] = [];
  for (let r = 0; r < WORLD_MAP.rows; r++) {
    for (let c = 0; c < WORLD_MAP.cols; c++) {
      const idx = r * WORLD_MAP.cols + c;
      if ((raw.charCodeAt(idx >> 3) >> (7 - (idx & 7))) & 1) {
        pts.push([-180 + (c + 0.5) * WORLD_MAP.step, WORLD_MAP.top - (r + 0.5) * WORLD_MAP.step]);
      }
    }
  }
  return pts;
}

const DESTINATION_LON_LAT: [number, number][] = [
  [-122, 47],
  [-105, 52],
  [-74, 41],
  [-58, -34],
  [-0.1, 51],
  [13, 52],
  [37, 55],
  [31, 30],
  [3, 6],
  [28, -26],
  [55, 25],
  [77, 28],
  [104, 1],
  [121, 31],
  [151, -33],
];

export function HeroSection() {
  const { lang } = useApp();
  const t = COPY[lang];
  const [activeTab, setActiveTab] = useState<PreviewTab>("campaigns");

  const landDots = useMemo(() => decodeLandPoints().map(project), []);
  const originXY = project(ORIGIN);
  const arcs = useMemo(
    () =>
      DESTINATION_LON_LAT.map((ll) => {
        const end = project(ll);
        const arcLift = Math.min(90, Math.hypot(end[0] - originXY[0], end[1] - originXY[1]) * 0.35);
        const ctrl: [number, number] = [
          (originXY[0] + end[0]) / 2,
          Math.min(originXY[1], end[1]) - arcLift,
        ];
        return {
          end,
          d: `M${originXY[0]} ${originXY[1]} Q${ctrl[0]} ${ctrl[1]} ${end[0]} ${end[1]}`,
        };
      }),
    [originXY]
  );

  const tabs: { id: PreviewTab; label: string; icon: React.ReactNode }[] = [
    { id: "campaigns", label: "Campaigns", icon: <Megaphone className="h-3.5 w-3.5" /> },
    { id: "flows", label: "Flows", icon: <GitBranch className="h-3.5 w-3.5" /> },
    { id: "messenger", label: "Messenger", icon: <MessageSquare className="h-3.5 w-3.5" /> },
  ];

  return (
    <section
      data-landing-hero="true"
      className="relative overflow-hidden border-b border-border pt-20 pb-0 sm:pt-24 lg:pt-24"
    >
      {/* Exact 14px-grid Bayer-dithered Canvas Tile Field */}
      <HeroTileCanvas />

      <div className="mk-container relative z-10" data-hero-content="true">
        <div className="max-w-[850px]">
          <h1 className="tracking-display text-[clamp(34px,5.6vw,60px)] font-bold leading-[1.04] text-foreground">
            {t.heroTitle}
          </h1>
          <p className="mt-5 text-[clamp(16px,2vw,18px)] leading-relaxed text-muted-foreground">
            {t.heroSub}
          </p>

          <div className="mk-hero-buttons mt-7 flex flex-wrap items-center gap-2.5">
            <a
              href={EXTERNAL_LINKS.register}
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{t.getStarted}</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex h-11 items-center gap-1.5 rounded-md border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>{t.seePricing}</span>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </Link>

            <div className="ml-1 flex items-center gap-2.5 sm:ml-2">
              <div className="flex -space-x-2.5">
                {[
                  { src: "https://randomuser.me/api/portraits/men/32.jpg", alt: "Customer avatar 1" },
                  { src: "https://randomuser.me/api/portraits/women/44.jpg", alt: "Customer avatar 2" },
                  { src: "https://randomuser.me/api/portraits/men/65.jpg", alt: "Customer avatar 3" },
                  { src: "https://randomuser.me/api/portraits/women/68.jpg", alt: "Customer avatar 4" },
                ].map((avatar) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={36}
                    height={36}
                    loading="lazy"
                    decoding="async"
                    className="h-9 w-9 rounded-full border-2 border-background object-cover ring-1 ring-border/40"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                500+ teams
              </span>
            </div>
          </div>
        </div>

        {/* Interactive 3-Tab Product Preview (flush to bottom border) */}
        <div className="mk-showcase mt-10 text-start">
          <div className="mk-showcase-toolbar border-b bg-card">
            <div role="tablist" aria-label="Product Preview" className="mk-showcase-tabs">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-state={active ? "active" : "inactive"}
                    onClick={() => setActiveTab(tab.id)}
                    className="mk-showcase-tab flex items-center justify-center gap-2 text-xs font-medium transition-colors sm:text-sm"
                  >
                    {tab.icon}
                    <span className="mk-tab-label">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Panel: Campaigns (100% matching my.bipsms.com) */}
          {activeTab === "campaigns" && (
            <div
              role="tabpanel"
              className="mk-showcase-panel grid w-full gap-4 p-4 pb-6 sm:p-5 sm:pb-8 md:grid-cols-12"
            >
              <div className="flex min-h-0 flex-col justify-between gap-3 md:col-span-8">
                {/* Top Skeleton + Completed Badge */}
                <div className="flex items-center justify-between">
                  <div className="h-2.5 w-36 rounded-full bg-secondary" />
                  <span className="rounded bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium text-emerald-500">
                    Completed
                  </span>
                </div>

                {/* Dense Dot-Matrix World Map */}
                <div className="flex min-h-0 flex-1 items-center justify-center rounded-lg border border-border/60 bg-background/50 p-2">
                  <svg
                    viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
                    preserveAspectRatio="xMidYMid meet"
                    className="h-full w-full"
                    aria-label="Global SMS & Omnichannel Delivery Map"
                  >
                    {landDots.map(([cx, cy], idx) => (
                      <circle
                        key={idx}
                        cx={cx}
                        cy={cy}
                        r="1.9"
                        className="fill-muted-foreground/35"
                      />
                    ))}

                    {arcs.map((arc, idx) => (
                      <g key={idx}>
                        <path
                          d={arc.d}
                          fill="none"
                          className="stroke-foreground/55"
                          strokeWidth="1.35"
                        />
                        <circle cx={arc.end[0]} cy={arc.end[1]} r="3.2" className="fill-foreground" />
                      </g>
                    ))}

                    <circle
                      cx={originXY[0]}
                      cy={originXY[1]}
                      r="4.5"
                      className="fill-foreground stroke-background"
                      strokeWidth="2"
                    />
                  </svg>
                </div>

                {/* Progress Bar + 6,000 / 6,000 */}
                <div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                    <div className="h-full w-full rounded-full bg-emerald-500" />
                  </div>
                  <p className="mt-2.5 flex items-baseline gap-1 text-sm font-medium text-muted-foreground">
                    <span className="font-semibold text-foreground">6,000</span>
                    <span>/ 6,000</span>
                  </p>
                </div>
              </div>

              {/* Right 4 KPI Sparkline Cards with Area Fill */}
              <div className="grid grid-cols-2 gap-2.5 md:col-span-4 md:grid-cols-1">
                <div className="flex flex-col justify-between rounded-lg border border-border bg-background/60 p-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-muted-foreground">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500/15 text-emerald-500">
                      <Send className="h-3 w-3" />
                    </span>
                    <span>SENT</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-foreground">6,000</p>
                  <svg viewBox="0 0 180 28" className="mt-1 h-6 w-full">
                    <defs>
                      <linearGradient id="kpi-sent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#21c45d" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#21c45d" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 24 L30 22 L60 19 L90 20 L120 14 L150 10 L180 12 L180 28 L0 28 Z"
                      fill="url(#kpi-sent)"
                    />
                    <path
                      d="M0 24 L30 22 L60 19 L90 20 L120 14 L150 10 L180 12"
                      fill="none"
                      stroke="#21c45d"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-border bg-background/60 p-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-muted-foreground">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-500/15 text-emerald-500">
                      <CheckCheck className="h-3 w-3" />
                    </span>
                    <span>DELIVERED</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-foreground">5,892</p>
                  <svg viewBox="0 0 180 28" className="mt-1 h-6 w-full">
                    <defs>
                      <linearGradient id="kpi-del" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#21c45d" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#21c45d" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 25 L30 20 L60 19 L90 15 L120 14 L150 8 L180 10 L180 28 L0 28 Z"
                      fill="url(#kpi-del)"
                    />
                    <path
                      d="M0 25 L30 20 L60 19 L90 15 L120 14 L150 8 L180 10"
                      fill="none"
                      stroke="#21c45d"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-border bg-background/60 p-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-muted-foreground">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-amber-500/15 text-amber-500">
                      <MousePointerClick className="h-3 w-3" />
                    </span>
                    <span>CLICKS</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-foreground">942</p>
                  <svg viewBox="0 0 180 28" className="mt-1 h-6 w-full">
                    <defs>
                      <linearGradient id="kpi-clicks" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f59f0a" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#f59f0a" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 23 L30 20 L60 22 L90 14 L120 16 L150 8 L180 13 L180 28 L0 28 Z"
                      fill="url(#kpi-clicks)"
                    />
                    <path
                      d="M0 23 L30 20 L60 22 L90 14 L120 16 L150 8 L180 13"
                      fill="none"
                      stroke="#f59f0a"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div className="flex flex-col justify-between rounded-lg border border-border bg-background/60 p-3">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-muted-foreground">
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-purple-500/15 text-purple-400">
                      <Reply className="h-3 w-3" />
                    </span>
                    <span>REPLIES</span>
                  </div>
                  <p className="mt-1 text-xl font-bold text-foreground">117</p>
                  <svg viewBox="0 0 180 28" className="mt-1 h-6 w-full">
                    <defs>
                      <linearGradient id="kpi-rep" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 24 L30 21 L60 22 L90 18 L120 14 L150 11 L180 15 L180 28 L0 28 Z"
                      fill="url(#kpi-rep)"
                    />
                    <path
                      d="M0 24 L30 21 L60 22 L90 18 L120 14 L150 11 L180 15"
                      fill="none"
                      stroke="#a855f7"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel: Flows (880x460 dotted canvas + Bezier SVG edges + 5 nodes) */}
          {activeTab === "flows" && (
            <div role="tabpanel" className="mk-showcase-panel grid w-full pb-6 md:grid-cols-12">
              <div className="hidden border-r border-border bg-card p-4 md:col-span-3 md:block">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  Nodes
                </p>
                <div className="mt-3 space-y-2 text-xs">
                  {[
                    { name: "Inbound Message", tone: "border-blue-500/40 text-blue-400" },
                    { name: "Condition", tone: "border-amber-500/40 text-amber-400" },
                    { name: "Send Message", tone: "border-emerald-500/40 text-emerald-400" },
                    { name: "AI Assist", tone: "border-purple-500/40 text-purple-400" },
                    { name: "Add Tag", tone: "border-border text-foreground" },
                  ].map((node) => (
                    <div
                      key={node.name}
                      className={`rounded-md border bg-secondary/40 px-3 py-2 font-medium ${node.tone}`}
                    >
                      {node.name}
                    </div>
                  ))}
                </div>
              </div>

              <div className="mk-flow-canvas relative flex items-center justify-center p-4 sm:p-6 md:col-span-9">
                <div className="relative w-full">
                  <svg viewBox="0 0 880 460" className="h-auto w-full overflow-visible">
                    {/* Cubic Bezier Edges matching FlowsPanel.js */}
                    <g fill="none" stroke="var(--muted-foreground)" strokeWidth="2">
                      <path d="M440 88 C440 114 440 114 440 140" />
                      <path d="M390 224 C390 258 225 258 225 292" />
                      <path d="M490 224 C490 258 655 258 655 292" />
                      <path d="M225 364 C225 382 225 382 225 400" />
                    </g>

                    {/* Edge Labels */}
                    <text x="305" y="254" className="fill-muted-foreground text-[12px] font-semibold">
                      true
                    </text>
                    <text x="565" y="254" className="fill-muted-foreground text-[12px] font-semibold">
                      false
                    </text>

                    {/* Trigger Node */}
                    <foreignObject x="335" y="24" width="210" height="64">
                      <div className="rounded-lg border border-blue-500/40 bg-card p-3 shadow-sm">
                        <p className="font-mono text-[10px] uppercase text-blue-400">Trigger</p>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">
                          Inbound Message
                        </p>
                      </div>
                    </foreignObject>

                    {/* Condition Node */}
                    <foreignObject x="335" y="140" width="210" height="84">
                      <div className="rounded-lg border border-amber-500/40 bg-card p-3 shadow-sm">
                        <p className="font-mono text-[10px] uppercase text-amber-400">Condition</p>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">
                          VIP or High Intent
                        </p>
                      </div>
                    </foreignObject>

                    {/* AI Assist Node */}
                    <foreignObject x="120" y="292" width="210" height="72">
                      <div className="rounded-lg border border-purple-500/40 bg-card p-3 shadow-sm">
                        <p className="font-mono text-[10px] uppercase text-purple-400">AI Assist</p>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">
                          Draft Reply
                        </p>
                      </div>
                    </foreignObject>

                    {/* Send Node */}
                    <foreignObject x="550" y="292" width="210" height="72">
                      <div className="rounded-lg border border-emerald-500/40 bg-card p-3 shadow-sm">
                        <p className="font-mono text-[10px] uppercase text-emerald-400">Send</p>
                        <p className="mt-0.5 text-xs font-semibold text-foreground">
                          Send SMS / WABA
                        </p>
                      </div>
                    </foreignObject>

                    {/* Tag Node */}
                    <foreignObject x="120" y="400" width="210" height="56">
                      <div className="rounded-lg border border-border bg-card px-3 py-2 shadow-sm">
                        <p className="text-xs font-semibold text-foreground">Add Tag: Priority</p>
                      </div>
                    </foreignObject>
                  </svg>
                </div>
              </div>
            </div>
          )}

          {/* Tab Panel: Messenger */}
          {activeTab === "messenger" && (
            <div role="tabpanel" className="mk-showcase-panel grid w-full pb-6 md:grid-cols-12">
              <div className="border-b border-border md:col-span-5 md:border-r md:border-b-0">
                <div className="divide-y divide-border">
                  <div className="flex items-start gap-3 bg-accent/50 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                      MJ
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          Maya Johnson
                        </p>
                        <span className="text-[11px] text-muted-foreground">now</span>
                      </div>
                      <p className="text-xs text-muted-foreground">+1 415 555 0132</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        Yes, it ships this afternoon. Tracking is on its way.
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="inline-flex items-center gap-1 rounded border border-border px-1.5 py-0.5 text-muted-foreground">
                          <User className="h-2.5 w-2.5" /> Jordan Lee
                        </span>
                        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-medium text-emerald-500">
                          Resolved
                        </span>
                        <span className="rounded border border-border px-1.5 py-0.5 text-muted-foreground">
                          Support
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                      DK
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          Daniel Kim
                        </p>
                        <span className="text-[11px] text-muted-foreground">4 minutes ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">+1 212 555 0147</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">See you Friday.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                      PP
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          Priya Patel
                        </p>
                        <span className="text-[11px] text-muted-foreground">27 minutes ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">+1 312 555 0119</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        Can you send the size chart?
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-rose-600 text-xs font-bold text-white">
                      LR
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-semibold text-foreground">
                          Lucas Rivera
                        </p>
                        <span className="text-[11px] text-muted-foreground">2 hours ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">+1 617 555 0164</p>
                      <p className="mt-1 truncate text-xs text-muted-foreground">
                        Got it, thanks!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between p-4 sm:p-5 md:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                        MJ
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-foreground">Maya Johnson</p>
                        <p className="text-[11px] text-muted-foreground">+1 415 555 0132</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5 text-muted-foreground">
                      <span className="rounded-md border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground">
                        Resolved
                      </span>
                      <Search className="h-4 w-4" />
                      <Pin className="h-4 w-4" />
                      <MoreVertical className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 font-medium text-amber-500">
                      ↑ High
                    </span>
                    <span className="rounded border border-border px-2 py-0.5 text-foreground">
                      Support
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Tag className="h-3 w-3" /> Add Label
                    </span>
                  </div>

                  <div className="mt-5 space-y-3 text-xs">
                    <div className="ml-auto max-w-[82%] rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-foreground">
                      <p>Your order #4821 is confirmed. We&apos;ll text you when it ships.</p>
                      <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] text-emerald-500">
                        <span>WABA</span>
                        <span>·</span>
                        <span>yesterday</span>
                        <CheckCheck className="h-3 w-3" />
                      </div>
                    </div>

                    <div className="mr-auto max-w-[75%] rounded-lg border border-border bg-secondary p-3 text-foreground">
                      <p>Is my order shipping today?</p>
                      <div className="mt-1.5 flex items-center gap-1.5 text-[10px] text-blue-400">
                        <span>SMS</span>
                        <span>·</span>
                        <span>now</span>
                      </div>
                    </div>

                    <div className="ml-auto max-w-[82%] rounded-lg border border-blue-500/30 bg-blue-500/10 p-3 text-foreground">
                      <p>Yes, it ships this afternoon. Tracking is on its way.</p>
                      <div className="mt-1.5 flex items-center justify-end gap-1.5 text-[10px] text-blue-400">
                        <span>SMS</span>
                        <span>·</span>
                        <span>now</span>
                        <CheckCheck className="h-3 w-3" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Suggest Reply</span>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3">
                    <p className="text-xs text-muted-foreground">Type a message</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2.5 text-xs text-muted-foreground">
                        <Paperclip className="h-3.5 w-3.5" />
                        <Smile className="h-3.5 w-3.5" />
                        <span>Reply via SMS</span>
                      </div>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-primary text-primary-foreground">
                        <Send className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
