import type { Metadata } from "next";
import React from "react";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Details on essential local storage and cookies used by BipSMS for theme, language, and live chat.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            eyebrow="Legal"
            title="Cookie Policy"
            sub="Last updated: 2026"
            className="mb-8"
          />
          <div className="max-w-3xl rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8">
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                BipSMS uses essential local storage and cookies to remember your theme preference
                (dark or light mode), language selection, and live support chat session via Tawk.to.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
