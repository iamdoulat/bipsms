"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Clock,
  Download,
  GitBranch,
  KeyRound,
  Languages,
  Lock,
  Mail,
  MessageCircle,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import { AI_STEPS, COPY, DATA_STEPS, FLOWS_STEPS, INBOX_STEPS, StepItem } from "@/lib/site-data";
import { useApp } from "./AppProvider";
import { SectionHead } from "./SectionHead";

const STEP_SECONDS = 6;

interface StepperBlockProps {
  id?: string;
  pennantLabel: string;
  title: string;
  subtitle: string;
  steps: StepItem[];
  flip?: boolean;
  bannerHeader?: boolean;
  renderVisual: (activeIndex: number) => React.ReactNode;
}

function StepperBlock({
  id,
  pennantLabel,
  title,
  subtitle,
  steps,
  flip = false,
  bannerHeader = false,
  renderVisual,
}: StepperBlockProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setInView(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const running = !reduced && inView && !paused;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      setActive((current) => (current + 1) % steps.length);
    }, STEP_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [active, running, steps.length]);

  return (
    <section id={id} className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
      <div className="mk-container">
        <SectionHead
          eyebrow={pennantLabel}
          title={title}
          sub={subtitle}
          variant={bannerHeader ? "banner" : "pennant"}
        />

        <div
          ref={rootRef}
          className={`mk-steps-showcase relative ${flip ? "mk-steps-flip" : ""}`}
          data-motion={reduced ? "static" : running ? "running" : "paused"}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="mk-step-desktop">
            <div className="mk-step-list" role="tablist" aria-orientation="vertical">
              {steps.map((step, idx) => {
                const isActive = active === idx;
                return (
                  <div key={step.num} className="mk-step-item" data-state={isActive ? "active" : "inactive"}>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-state={isActive ? "active" : "inactive"}
                      onClick={() => setActive(idx)}
                      className="mk-step-trigger flex items-start gap-3"
                    >
                      <span className="mk-step-number">{step.num}</span>
                      <span className="font-semibold">{step.title}</span>
                      {isActive && running && (
                        <span key={`${idx}-${active}`} className="mk-step-progress" aria-hidden="true" />
                      )}
                    </button>
                    {isActive && <p className="mk-step-description">{step.description}</p>}
                  </div>
                );
              })}
            </div>

            <div className="mk-step-visual mk-grid-bg">
              <div className="mk-illustration-enter w-full">
                <div className="mk-illustration-card">{renderVisual(active)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StepperShowcaseSections({
  group = "all",
}: {
  group?: "all" | "top" | "bottom";
}) {
  const { lang } = useApp();
  const t = COPY[lang];

  return (
    <>
      {(group === "all" || group === "top") && (
        <>
          {/* Shared Inbox */}
          <StepperBlock
            id="inbox"
            pennantLabel={t.inboxPennant}
            title={t.inboxTitle}
            subtitle={t.inboxSub}
            steps={INBOX_STEPS}
            renderVisual={(active) => {
              if (active === 0) {
                return (
                  <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                          MJ
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground">Maya Johnson</p>
                          <p className="text-[11px] text-muted-foreground">+1 415 555 0132</p>
                        </div>
                      </div>
                      <span className="rounded border border-border bg-secondary px-2 py-0.5 text-[11px] text-foreground">
                        Open
                      </span>
                    </div>
                    <div className="mt-4 space-y-2.5 text-xs">
                      <p className="font-mono text-[10px] uppercase text-muted-foreground">
                        Assign Owner &amp; Team
                      </p>
                      <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
                        <span className="inline-flex items-center gap-2 text-foreground">
                          <User className="h-3.5 w-3.5 text-muted-foreground" /> Jordan Lee
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[10px] text-emerald-500">
                          Assigned
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-border bg-background px-3 py-2">
                        <span className="inline-flex items-center gap-2 text-foreground">
                          <Users className="h-3.5 w-3.5 text-muted-foreground" /> Support Team
                        </span>
                        <span className="text-[10px] text-muted-foreground">Hand off</span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (active === 1) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="rounded-md border border-border bg-background p-3 text-xs">
                      <p className="text-[10px] text-muted-foreground">Maya Johnson · SMS</p>
                      <p className="mt-1 text-foreground">
                        Can we update the shipping address on order #4821?
                      </p>
                    </div>
                    <div className="rounded-md border border-amber-500/40 bg-amber-500/10 p-3 text-xs">
                      <p className="font-mono text-[10px] uppercase text-amber-500">
                        Private Note · Visible to team only
                      </p>
                      <p className="mt-1 text-foreground">
                        <span className="font-semibold text-amber-500">@Jordan Lee</span> verified
                        address in CRM. Ready to confirm dispatch.
                      </p>
                    </div>
                  </div>
                );
              }

              if (active === 2) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-foreground">Response Targets</span>
                      <span className="rounded bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-500">
                        ↑ High Priority
                      </span>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                        <span className="text-foreground">First Response SLA</span>
                        <span className="font-mono text-emerald-500">4m remaining</span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-border px-3 py-2.5">
                        <span className="text-foreground">Resolution Target</span>
                        <span className="font-mono text-foreground">On Track</span>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card shadow-sm">
                  <div className="flex items-start gap-3 p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-600 text-[11px] font-bold text-white">
                      MJ
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">Maya Johnson</span>
                        <span className="text-[10px] text-muted-foreground">now</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">+1 415 555 0132</p>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">
                        Yes, it ships this afternoon. Tracking is on its way.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-[11px] font-bold text-white">
                      DK
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">Daniel Kim</span>
                        <span className="text-[10px] text-muted-foreground">4 minutes ago</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">+1 212 555 0147</p>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">See you Friday.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[11px] font-bold text-white">
                      PP
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">Priya Patel</span>
                        <span className="text-[10px] text-muted-foreground">27 minutes ago</span>
                      </div>
                      <p className="text-[11px] text-muted-foreground">+1 312 555 0119</p>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">
                        Can you send the size chart?
                      </p>
                    </div>
                  </div>
                </div>
              );
            }}
          />

          {/* Flows (flipped) */}
          <StepperBlock
            id="flows"
            pennantLabel={t.flowsPennant}
            title={t.flowsTitle}
            subtitle={t.flowsSub}
            steps={FLOWS_STEPS}
            flip
            renderVisual={(active) => {
              if (active === 0) {
                return (
                  <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                    <span className="font-mono text-[10px] uppercase text-blue-500">Flow Trigger</span>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      Start From Any Message
                    </p>
                    <div className="mt-4 space-y-2 text-xs">
                      <div className="rounded-md border border-blue-500/35 bg-blue-500/10 px-3 py-2 text-foreground">
                        Keyword matches: &quot;PRICE&quot;, &quot;DEMO&quot;
                      </div>
                      <div className="rounded-md border border-border px-3 py-2 text-muted-foreground">
                        Or Contact Tag added: &quot;Inbound Lead&quot;
                      </div>
                    </div>
                  </div>
                );
              }

              if (active === 1) {
                return (
                  <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                      <GitBranch className="h-4 w-4 text-amber-500" />
                      <span>Condition Branch</span>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                      <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-3">
                        <p className="font-mono text-[10px] uppercase text-emerald-500">True</p>
                        <p className="mt-1 font-medium text-foreground">Send VIP Offer</p>
                      </div>
                      <div className="rounded-md border border-border bg-background p-3">
                        <p className="font-mono text-[10px] uppercase text-muted-foreground">False</p>
                        <p className="mt-1 font-medium text-foreground">Route to Support</p>
                      </div>
                    </div>
                  </div>
                );
              }

              if (active === 2) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2.5 text-xs">
                      <Clock className="h-4 w-4 text-amber-500" />
                      <span className="font-medium text-foreground">Wait 2 hours</span>
                    </div>
                    <div className="mx-auto h-4 w-px bg-border" />
                    <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 px-3 py-2.5 text-xs">
                      <p className="font-mono text-[10px] uppercase text-emerald-500">Follow Up</p>
                      <p className="mt-0.5 font-medium text-foreground">
                        Send WABA Reminder Template
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <p className="text-xs font-semibold text-foreground">A/B Test</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    Winner: B, by Click Rate
                  </p>

                  <div className="mt-4 grid grid-cols-12 text-[10px] font-medium text-muted-foreground">
                    <span className="col-span-6">Variant</span>
                    <span className="col-span-3 text-right">Clicks</span>
                    <span className="col-span-3 text-right">Click Rate</span>
                  </div>

                  <div className="mt-2 divide-y divide-border text-xs">
                    <div className="py-3">
                      <div className="grid grid-cols-12 items-center">
                        <span className="col-span-6 font-semibold text-foreground">A</span>
                        <span className="col-span-3 text-right font-mono text-foreground">84</span>
                        <span className="col-span-3 text-right font-mono text-foreground">8.6%</span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">
                        Fall Sale: 20% off everything this weekend.
                      </p>
                      <div className="mt-2 h-1 w-24 rounded-full bg-secondary" />
                    </div>

                    <div className="py-3">
                      <div className="grid grid-cols-12 items-center">
                        <div className="col-span-6 flex items-center gap-2">
                          <span className="font-semibold text-foreground">B</span>
                          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-500">
                            Winner
                          </span>
                        </div>
                        <span className="col-span-3 text-right font-mono text-foreground">142</span>
                        <span className="col-span-3 text-right font-mono text-foreground">14.5%</span>
                      </div>
                      <p className="mt-1 truncate text-[11px] text-muted-foreground">
                        Hi &#123;&#123;first_name&#125;&#125;, your 20% off code is waiting...
                      </p>
                      <div className="mt-2 h-1 w-36 rounded-full bg-foreground" />
                    </div>
                  </div>
                </div>
              );
            }}
          />
        </>
      )}

      {(group === "all" || group === "bottom") && (
        <>
          {/* AI */}
          <StepperBlock
            id="ai"
            pennantLabel={t.aiPennant}
            title={t.aiTitle}
            subtitle={t.aiSub}
            steps={AI_STEPS}
            renderVisual={(active) => {
              if (active === 0) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      <span>Suggested Reply</span>
                    </div>
                    <div className="rounded-md border border-border bg-background p-3 text-xs text-muted-foreground">
                      &quot;Do you support WABA templates and Android SIMs together?&quot;
                    </div>
                    <div className="rounded-md border border-amber-500/35 bg-amber-500/10 p-3 text-xs text-foreground">
                      &quot;Yes! You can connect both in Settings → Channels and reply from one
                      shared inbox.&quot;
                    </div>
                  </div>
                );
              }

              if (active === 1) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <p className="font-mono text-[10px] uppercase text-muted-foreground">
                      Thread Summary · 14 Messages
                    </p>
                    <ul className="space-y-2 text-xs text-foreground">
                      <li className="rounded border border-border px-3 py-2">
                        • Needs 5,000 outbound SMS/month on Starter plan
                      </li>
                      <li className="rounded border border-border px-3 py-2">
                        • Requested WooCommerce order notification webhook
                      </li>
                      <li className="rounded border border-border px-3 py-2">
                        • Waiting on WABA token verification
                      </li>
                    </ul>
                  </div>
                );
              }

              if (active === 2) {
                return (
                  <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <Languages className="h-3.5 w-3.5 text-blue-500" />
                      <span>Two-Way Translation</span>
                    </div>
                    <div className="rounded-md border border-border bg-background p-3 text-xs">
                      <span className="font-mono text-[10px] text-muted-foreground">ES → EN</span>
                      <p className="mt-1 text-foreground">
                        &quot;¿Cuándo llega mi pedido?&quot; → &quot;When does my order
                        arrive?&quot;
                      </p>
                    </div>
                  </div>
                );
              }

              return (
                <div className="space-y-3 rounded-lg border border-border bg-card p-5 shadow-sm">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-purple-500" />
                    <span>Flow From Prompt</span>
                  </div>
                  <div className="rounded-md border border-border bg-background p-3 text-xs text-muted-foreground">
                    &quot;Send a WhatsApp welcome, wait 1 day, then follow up by SMS.&quot;
                  </div>
                  <div className="rounded-md border border-emerald-500/35 bg-emerald-500/10 p-3 text-xs text-emerald-600">
                    ✓ Generated 3-node Flow draft ready for review
                  </div>
                </div>
              );
            }}
          />

          {/* Own Your Data (banner head) */}
          <StepperBlock
            id="data"
            pennantLabel={t.dataPennant}
            title={t.dataTitle}
            subtitle={t.dataSub}
            steps={DATA_STEPS}
            bannerHeader
            renderVisual={(active) => {
              if (active === 0) {
                return (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 shadow-sm">
                      <Smartphone className="h-5 w-5 text-foreground" />
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-foreground">Your Phone</p>
                        <div className="mt-1.5 h-2 w-24 rounded-full bg-secondary" />
                      </div>
                    </div>

                    {[
                      {
                        label: "SMS",
                        icon: <Smartphone className="h-3 w-3" />,
                        badgeClass: "bg-blue-500/15 text-blue-500",
                      },
                      {
                        label: "WABA",
                        icon: <MessageCircle className="h-3 w-3" />,
                        badgeClass: "bg-emerald-500/15 text-emerald-500",
                      },
                      {
                        label: "WhatsApp",
                        icon: <Phone className="h-3 w-3" />,
                        badgeClass: "bg-amber-500/15 text-amber-500",
                      },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-lg border border-border bg-card px-4 py-3.5 shadow-sm"
                      >
                        <span
                          className={`inline-flex items-center gap-1.5 rounded px-2 py-0.5 text-xs font-medium ${row.badgeClass}`}
                        >
                          {row.icon}
                          <span>{row.label}</span>
                        </span>
                        <span className="rounded border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-medium text-foreground">
                          Your Number
                        </span>
                      </div>
                    ))}
                  </div>
                );
              }

              if (active === 1) {
                return (
                  <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                    <KeyRound className="h-5 w-5 text-foreground" />
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      Your Accounts, Connected
                    </p>
                    <div className="mt-4 space-y-2.5 text-xs">
                      <div className="flex items-center justify-between rounded-md border border-border px-3.5 py-2.5">
                        <span className="inline-flex items-center gap-2 font-medium text-foreground">
                          <Send className="h-3.5 w-3.5 text-blue-500" />
                          <span>SMS Provider</span>
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-500">
                          Connected
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-border px-3.5 py-2.5">
                        <span className="inline-flex items-center gap-2 font-medium text-foreground">
                          <Mail className="h-3.5 w-3.5 text-amber-500" />
                          <span>Mailbox</span>
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-500">
                          Connected
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-md border border-border px-3.5 py-2.5">
                        <span className="inline-flex items-center gap-2 font-medium text-foreground">
                          <Sparkles className="h-3.5 w-3.5 text-purple-500" />
                          <span>AI Key</span>
                        </span>
                        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-500">
                          Connected
                        </span>
                      </div>
                    </div>
                  </div>
                );
              }

              if (active === 2) {
                return (
                  <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                    <Download className="h-5 w-5 text-foreground" />
                    <p className="mt-3 text-sm font-semibold text-foreground">
                      Your Export Is Ready
                    </p>
                    <div className="mt-4 space-y-2.5 font-mono text-xs text-foreground">
                      <div className="rounded-md border border-border px-3.5 py-2.5">contacts.csv</div>
                      <div className="rounded-md border border-border px-3.5 py-2.5">
                        conversations.json
                      </div>
                      <div className="rounded-md border border-border px-3.5 py-2.5">
                        account-data.zip
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
                  <Lock className="h-5 w-5 text-foreground" />
                  <p className="mt-3 text-sm font-semibold text-foreground">Private Workspace</p>
                  <div className="mt-4 rounded-lg border border-border bg-background p-4">
                    <p className="text-xs font-semibold text-foreground">Your Team</p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="rounded-md bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                        Owner
                      </span>
                      <span className="rounded-md border border-border bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                        Member
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 text-xs text-muted-foreground">Only Your Team Has Access</p>
                </div>
              );
            }}
          />
        </>
      )}
    </>
  );
}
