import type { Metadata } from "next";
import React from "react";
import { ArrowRight, Check, Minus } from "lucide-react";
import { EXTERNAL_LINKS, PRICING_PLANS } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free on BipSMS. Compare Free, Starter, Pro, and Enterprise plans for contacts, channels, team members, and outbound SMS.",
  alternates: { canonical: "/pricing" },
};

const PLAN_SPECS = [
  { key: "contacts", label: "Contacts" },
  { key: "channels", label: "Channels" },
  { key: "members", label: "Team Members" },
  { key: "smsPerMonth", label: "Outbound SMS / month" },
  { key: "credits", label: "Monthly Credits" },
] as const;

const COMPARE_ROWS = [
  { feature: "Contacts", values: ["10", "5,000", "20,000", "Unlimited"] },
  { feature: "Connected Channels", values: ["10", "All", "All", "All"] },
  { feature: "Team Members", values: ["Owner only", "2", "10", "Unlimited"] },
  { feature: "Outbound SMS / month", values: ["50", "5,000", "20,000", "Unlimited"] },
  { feature: "Monthly Credits", values: ["5", "100", "500", "2,000"] },
  { feature: "Shared Messenger Inbox", values: [true, true, true, true] },
  { feature: "Visual Flow Builder", values: [true, true, true, true] },
  { feature: "AI Reply & Summaries", values: [false, true, true, true] },
  { feature: "A/B Campaign Testing", values: [false, true, true, true] },
  { feature: "Developer REST API & Webhooks", values: [true, true, true, true] },
  { feature: "MCP Server Access", values: [false, true, true, true] },
  { feature: "Long-term Audit Retention", values: [false, false, false, true] },
];

export default function PricingPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            as="h1"
            eyebrow="Pricing"
            title="Plans for Every Stage"
            sub="Start free. Upgrade when you need more channels, seats or volume."
            className="mb-10"
          />

          <div className="mk-hairline-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {PRICING_PLANS.map((plan) => (
              <div key={plan.name} className="mk-hairline-cell flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                    {plan.name}
                  </h2>
                  {plan.popular && (
                    <span className="rounded border border-border bg-secondary px-2 py-0.5 text-[10px] font-medium text-foreground">
                      Most Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold tracking-display text-foreground">
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className="text-xs text-muted-foreground">{plan.period}</span>
                  )}
                </div>
                <p className="mt-2 min-h-[32px] text-xs leading-relaxed text-muted-foreground">
                  {plan.description}
                </p>

                <a
                  href={EXTERNAL_LINKS.register}
                  className={`mt-5 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-md text-xs font-semibold transition-colors ${
                    plan.popular
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-border bg-secondary text-foreground hover:bg-accent"
                  }`}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-xs">
                  {PLAN_SPECS.map((spec) => (
                    <li key={spec.key} className="flex items-center justify-between gap-2">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-semibold text-foreground">
                        {plan.specs[spec.key]}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        {/* Comparison Table */}
        <div id="compare" className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Compare All Features
          </h2>
          <div className="mt-6 overflow-x-auto rounded-[var(--radius)] border border-border">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-border bg-muted/40">
                <tr>
                  <th className="p-4 font-semibold text-foreground">Feature</th>
                  {PRICING_PLANS.map((p) => (
                    <th key={p.name} className="p-4 font-semibold text-foreground">
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 font-medium text-foreground">{row.feature}</td>
                    {row.values.map((val, i) => (
                      <td key={i} className="p-4 text-muted-foreground">
                        {typeof val === "boolean" ? (
                          val ? (
                            <Check className="h-4 w-4 text-emerald-500" />
                          ) : (
                            <Minus className="h-4 w-4 text-muted-foreground/40" />
                          )
                        ) : (
                          val
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
}
