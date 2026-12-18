import type { Metadata } from "next";
import React from "react";
import { Check, Mail } from "lucide-react";
import { PennantBadge } from "@/components/PennantBadge";
import { SectionHead } from "@/components/SectionHead";
import { PixelTileField } from "@/components/PixelTileField";

export const metadata: Metadata = {
  title: "Service Status",
  description:
    "Live operational status, uptime history, and response times for BipSMS messaging services.",
  alternates: { canonical: "/status" },
};

type BarStatus = "nodata" | "ok" | "warn" | "down";

const BAR_COLORS: Record<BarStatus, string> = {
  nodata: "bg-slate-700/70",
  ok: "bg-emerald-500",
  warn: "bg-amber-500",
  down: "bg-red-500",
};

function buildBars(total: number, tail: BarStatus[]): BarStatus[] {
  const pad = Math.max(0, total - tail.length);
  return [...Array<BarStatus>(pad).fill("nodata"), ...tail];
}

const SERVICES = [
  {
    name: "WhatsApp",
    uptime: "96.72% uptime",
    status: "Operational",
    statusColor: "text-emerald-500",
    dotColor: "bg-emerald-500",
    connection: "Available",
    connectionStyle: "bg-emerald-500/15 text-emerald-400",
    bars: buildBars(64, [
      "down", "ok", "ok", "down", "ok", "warn", "ok", "warn", "ok", "ok", "ok",
      "ok", "ok", "ok", "down", "ok", "ok", "ok", "ok", "ok",
    ]),
  },
  {
    name: "Telegram",
    uptime: "99.71% uptime",
    status: "Operational",
    statusColor: "text-emerald-500",
    dotColor: "bg-emerald-500",
    connection: "Available",
    connectionStyle: "bg-emerald-500/15 text-emerald-400",
    bars: buildBars(64, [
      "warn", "warn", "ok", "ok", "ok", "ok", "ok", "ok", "warn", "ok", "ok", "ok", "ok",
    ]),
  },
  {
    name: "SMPP",
    uptime: "59.41% uptime",
    status: "Operational",
    statusColor: "text-emerald-500",
    dotColor: "bg-emerald-500",
    connection: "Available",
    connectionStyle: "bg-emerald-500/15 text-emerald-400",
    bars: buildBars(64, Array<BarStatus>(20).fill("down")),
  },
];

const RESPONSE_BARS = [
  92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 86, 92, 92, 92, 92,
  92, 92, 92, 92, 84, 92, 92, 92, 92, 92, 92, 92, 92, 92, 92, 80, 92, 92, 92, 92,
];

const INCIDENTS = [
  { date: "Now:", text: "SMPP down. Identified: SMPP servers are not responding." },
  { date: "Dec 10:", text: "SMPP down. Resolved after 17 hours 43 minutes 9 seconds." },
  { date: "Dec 9:", text: "SMPP down. Resolved after 5 hours 17 minutes 8 seconds." },
  { date: "Dec 4:", text: "SMPP down. Resolved after 18 hours 24 minutes 6 seconds." },
  { date: "Nov 25:", text: "SMPP down. Resolved after 1 week 1 day 7 hours." },
];

export default function StatusPage() {
  return (
    <div className="mk-main">
      {/* Hero */}
      <section className="mk-grid-bg relative pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="mk-container relative text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-6 hidden w-[72px] overflow-hidden opacity-75 md:block"
          >
            <PixelTileField rows={14} cols={5} variant="corner" className="h-full w-full scale-x-[-1]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 right-6 hidden w-[72px] overflow-hidden opacity-75 md:block"
          >
            <PixelTileField rows={14} cols={5} variant="corner" className="h-full w-full" />
          </div>

          <div className="flex justify-center">
            <PennantBadge label="Status" />
          </div>
          <h1 className="mx-auto mt-5 tracking-display text-[clamp(30px,4.5vw,48px)] font-bold leading-[1.08] text-foreground">
            Service Status
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            Live status of our services. Locations show where our servers are.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              href="#activity"
              className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              <Mail className="h-3.5 w-3.5 text-muted-foreground" />
              <span>Get Updates</span>
            </a>
          </div>
        </div>
      </section>

      {/* Service Health */}
      <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <SectionHead eyebrow="Services" title="Service Health" className="mb-8" />

          <div className="overflow-hidden rounded-[var(--radius)] border border-border bg-card">
            {/* Top Alert Banner */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-emerald-950/35 px-5 py-4">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex size-8 items-center justify-center rounded-md border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                  <Check className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">All services operational</p>
                  <p className="text-xs text-muted-foreground">
                    Checked 1 minute ago &bull; refreshes every minute
                  </p>
                </div>
              </div>
              <a
                href="#activity"
                className="text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
              >
                View History
              </a>
            </div>

            {/* Table Header */}
            <div className="hidden grid-cols-12 border-b border-border px-5 py-3 text-[11px] font-medium text-muted-foreground sm:grid">
              <div className="col-span-5">Service</div>
              <div className="col-span-4">Status</div>
              <div className="col-span-3">New Connections</div>
            </div>

            {/* Service Rows */}
            <div className="divide-y divide-border">
              {SERVICES.map((svc) => (
                <div key={svc.name} className="px-5 py-4">
                  <div className="flex flex-col gap-2 sm:grid sm:grid-cols-12 sm:items-center">
                    <div className="flex flex-wrap items-baseline gap-2 sm:col-span-5">
                      <span className="text-sm font-semibold text-foreground">{svc.name}</span>
                      <span className="text-[11px] text-muted-foreground">{svc.uptime}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 sm:contents">
                      <div className={`flex items-center gap-1.5 text-xs font-medium sm:col-span-4 ${svc.statusColor}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${svc.dotColor}`} />
                        <span>{svc.status}</span>
                      </div>
                      <div className="sm:col-span-3">
                        <span
                          className={`inline-flex rounded px-2 py-0.5 text-[11px] font-medium ${svc.connectionStyle}`}
                        >
                          {svc.connection}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 90-day uptime bars */}
                  <div className="mt-3 flex gap-[1.5px] sm:gap-[2px]">
                    {svc.bars.map((state, idx) => (
                      <span
                        key={idx}
                        className={`h-5 flex-1 rounded-[1px] ${BAR_COLORS[state]} ${
                          idx < 24 ? "hidden sm:block" : ""
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-5 py-3 text-[11px] text-muted-foreground">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-emerald-500" />
                  Operational
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-amber-400" />
                  Degraded
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-amber-500" />
                  Short outage
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-red-500" />
                  Outage
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-blue-500" />
                  Maintenance
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-[1px] bg-slate-700" />
                  No data
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span>90 days ago</span>
                <span>Today</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time and Incidents */}
      <section id="activity" className="relative pt-4 pb-16 sm:pt-6 sm:pb-20 lg:pt-6 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            eyebrow="Activity"
            title="Response Time and Incidents"
            className="mb-8"
          />

          <div className="grid gap-4 md:grid-cols-2">
            {/* Response Time Card */}
            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Health Check Response Time
                </h3>
                <span className="text-xs text-muted-foreground">Past 24 hours, median 8 ms</span>
              </div>
              <div className="mt-6 flex h-24 items-end gap-[3px]">
                {RESPONSE_BARS.map((height, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-[1px] bg-foreground/75"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            {/* Incidents Card */}
            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <h3 className="text-sm font-semibold text-foreground">
                Incidents and Maintenance
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs">
                {INCIDENTS.map((inc) => (
                  <li key={inc.date} className="leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">{inc.date}</span>{" "}
                    {inc.text}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted-foreground">
                +4 more{" "}
                <a
                  href="#activity"
                  className="ml-1 font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
                >
                  View History
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
