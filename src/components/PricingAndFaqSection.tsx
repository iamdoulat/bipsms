"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ChevronDown, MessageSquare } from "lucide-react";
import { COPY, EXTERNAL_LINKS, FAQS, PRICING_PLANS } from "@/lib/site-data";
import { useApp } from "./AppProvider";
import { SectionHead } from "./SectionHead";

const MCP_LOGOS = [
  { name: "ChatGPT", logo: "/images/works-with/chatgpt.svg", logoDark: "/images/works-with/chatgpt-dark.svg" },
  { name: "Claude", logo: "/images/works-with/claude.svg" },
  { name: "Cursor", logo: "/images/works-with/cursor.svg", logoDark: "/images/works-with/cursor-dark.svg" },
];

const PLAN_SPECS = [
  { key: "contacts", label: "Contacts" },
  { key: "channels", label: "Channels" },
  { key: "members", label: "Team Members" },
  { key: "smsPerMonth", label: "Outbound SMS / month" },
  { key: "credits", label: "Monthly Credits" },
] as const;

export function PricingAndFaqSection() {
  const { lang } = useApp();
  const t = COPY[lang];

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <SectionHead
            eyebrow={t.pricingPennant}
            title={t.pricingTitle}
            sub={t.pricingSub}
          />

          <div
            className="mk-pricing-strip"
            style={
              {
                "--plan-columns": PRICING_PLANS.length,
                "--plan-highlight-rows": PLAN_SPECS.length,
              } as React.CSSProperties
            }
          >
            {PRICING_PLANS.map((plan) => (
              <div key={plan.name} className="mk-pricing-cell">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[13px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="rounded border border-border bg-secondary px-2 py-0.5 text-[10px] font-semibold text-foreground">
                      Most Popular
                    </span>
                  )}
                </div>

                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-[32px] font-bold leading-none tracking-display">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-xs text-muted-foreground">{plan.period}</span>
                  )}
                </div>

                <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>

                <a
                  href={EXTERNAL_LINKS.register}
                  className={`mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border bg-card text-foreground hover:bg-accent"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <ul className="mt-5 space-y-3 border-t border-border pt-4 text-[13px]">
                  {PLAN_SPECS.map((spec) => (
                    <li key={spec.key} className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-medium text-foreground">
                        {plan.specs[spec.key]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/pricing#compare"
              className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              <span>Compare All Features</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <div className="mk-faq-layout">
            <div>
              <SectionHead eyebrow={t.faqPennant} title={t.faqTitle} fringe="start" className="mb-8 lg:mb-0" />
            </div>

            <div className="mx-auto max-w-[720px] space-y-2">
              {FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-lg border border-border bg-card px-4 py-3"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pt-2 pb-1 text-[14px] leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MCP */}
      <section className="relative py-14 sm:py-16 lg:py-20">
        <div className="mk-container">
          <div className="mx-auto flex max-w-4xl flex-col gap-0 rounded-[var(--radius)] border border-border bg-card p-6 sm:p-10">
            <span className="mk-label inline-flex w-fit items-center gap-1.5 text-mk-accent">
              {MCP_LOGOS.map((item) => (
                <React.Fragment key={item.logo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.logo}
                    alt=""
                    loading="lazy"
                    width={16}
                    height={16}
                    className={`object-contain ${item.logoDark ? "dark:hidden" : ""}`}
                  />
                  {item.logoDark && (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={item.logoDark}
                      alt=""
                      loading="lazy"
                      width={16}
                      height={16}
                      className="hidden object-contain dark:inline"
                    />
                  )}
                </React.Fragment>
              ))}
              <span>Model Context Protocol</span>
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight">{t.mcpTitle}</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
              {t.mcpSub}
            </p>
            <Link
              href="/mcp"
              className="mt-6 inline-flex h-10 w-fit items-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>{t.mcpCta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-14 sm:py-16 lg:py-20">
        <div className="mk-container">
          <div className="mk-grid-bg relative overflow-hidden rounded-lg border p-[clamp(24px,5vw,64px)] text-center">
            <h2 className="tracking-section text-[clamp(26px,4vw,38px)] font-bold">
              {t.finalTitle}
            </h2>
            <p className="mt-3 text-[16.5px] text-muted-foreground">{t.finalSub}</p>
            <div className="mt-[26px] flex flex-wrap justify-center gap-2.5">
              <a
                href={EXTERNAL_LINKS.register}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>{t.createAccount}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                href="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                <MessageSquare className="h-3.5 w-3.5 text-muted-foreground" />
                <span>{t.talkToSales}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
