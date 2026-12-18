"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BarChart3,
  Clock,
  GitBranch,
  Layers,
  Lock,
  Sparkles,
  TrendingUp,
  Users,
  Webhook,
} from "lucide-react";
import { COPY, HIGHLIGHT_FEATURES, PLAIN_FEATURES } from "@/lib/site-data";
import { useApp } from "./AppProvider";
import { SectionHead } from "./SectionHead";

const PLAIN_ICONS = [Users, Layers, Clock, Webhook, Lock, BarChart3];

export function FeaturesSection() {
  const { lang } = useApp();
  const t = COPY[lang];

  return (
    <section id="features" className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
      <div className="mk-container">
        <SectionHead
          eyebrow={t.featuresPennant}
          title={t.featuresTitle}
          sub={t.featuresSub}
          variant="banner"
        />

        {/* Visual highlight cards */}
        <div className="mk-grid-3">
          {HIGHLIGHT_FEATURES.map((item, idx) => (
            <div
              key={item.title}
              className="mk-fill-item"
              style={{ "--span-phone": 1, "--span-tablet": 2, "--span-desktop": 1 } as React.CSSProperties}
            >
              <Link
                href={item.href}
                className="mk-mini-card group flex flex-col overflow-hidden rounded-[var(--radius)] border border-border bg-card"
              >
                <div className="mk-mini-visual">
                  <div className="mk-illustration-card w-full max-w-[270px]">
                    {idx === 0 && (
                      <div className="space-y-2.5">
                        <div className="rounded-lg border border-blue-500/35 bg-card p-3 shadow-sm">
                          <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                            <GitBranch className="h-3.5 w-3.5 text-blue-500" />
                            <span>Keyword: &quot;HELP&quot;</span>
                          </div>
                        </div>
                        <div className="mx-auto h-4 w-px bg-border" />
                        <div className="rounded-lg border border-emerald-500/35 bg-card p-3 shadow-sm">
                          <p className="font-mono text-[10px] uppercase text-emerald-500">
                            Auto-Reply
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-foreground">
                            Send Help Center + Assign Team
                          </p>
                        </div>
                      </div>
                    )}
                    {idx === 1 && (
                      <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
                        <div className="flex items-center justify-between text-xs">
                          <span className="flex items-center gap-1.5 font-semibold text-foreground">
                            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> Variant B
                          </span>
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-500">
                            Winner · 14.5%
                          </span>
                        </div>
                        <div className="mt-3 space-y-2">
                          <div className="h-1.5 w-full rounded-full bg-secondary">
                            <div className="h-full w-4/5 rounded-full bg-emerald-500" />
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-secondary">
                            <div className="h-full w-2/5 rounded-full bg-muted-foreground/40" />
                          </div>
                        </div>
                      </div>
                    )}
                    {idx === 2 && (
                      <div className="space-y-2.5">
                        <div className="rounded-lg border border-border bg-card p-3 text-xs text-muted-foreground shadow-sm">
                          &quot;When does my order #4821 ship?&quot;
                        </div>
                        <div className="rounded-lg border border-amber-500/35 bg-card p-3 shadow-sm">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-amber-500">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>AI Draft Ready</span>
                          </div>
                          <p className="mt-1 text-xs text-foreground">
                            &quot;Your order ships today at 4 PM...&quot;
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start justify-between gap-3 border-t border-border p-5">
                  <div className="min-w-0">
                    <h3 className="text-[16px] font-semibold">{item.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
              </Link>
            </div>
          ))}
        </div>

        {/* Plain feature grid */}
        <div className="mk-grid-3 mk-plain-features">
          {PLAIN_FEATURES.map((feat, idx) => {
            const Icon = PLAIN_ICONS[idx] ?? Layers;
            return (
              <div
                key={feat.title}
                className="mk-fill-item"
                style={{ "--span-phone": 2, "--span-tablet": 2, "--span-desktop": 1 } as React.CSSProperties}
              >
                <div className="mk-icon-card gap-0 p-6">
                  <div className="mk-feature-icon flex size-10 shrink-0 items-center justify-center rounded-lg bg-mk-accent/10 text-mk-accent">
                    <Icon className="size-5" />
                  </div>
                  <div className="mk-feature-copy min-w-0">
                    <h3 className="text-[16px] font-semibold">{feat.title}</h3>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-muted-foreground">
                      {feat.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">62 features</span> across 6 areas.
          </p>
          <Link
            href="/features"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:bg-accent"
          >
            <span>See All Features</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
