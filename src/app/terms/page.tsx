import type { Metadata } from "next";
import React from "react";
import { CONTACT_INFO } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing access to BipSMS omnichannel messaging and API services.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            eyebrow="Legal"
            title="Terms of Service"
            sub="Last updated: 2026"
            className="mb-8"
          />
          <div className="max-w-3xl rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8">
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                By accessing BipSMS (bipsms.com), you agree to comply with applicable messaging
                regulations, carrier rules, and opt-in requirements for SMS, WABA, WhatsApp, and
                social channels.
              </p>
              <p>
                Questions regarding these terms can be directed to{" "}
                <a
                  href={`mailto:${CONTACT_INFO.salesEmail}`}
                  className="text-foreground underline underline-offset-4"
                >
                  {CONTACT_INFO.salesEmail}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
