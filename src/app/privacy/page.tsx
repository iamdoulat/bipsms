import type { Metadata } from "next";
import React from "react";
import { CONTACT_INFO } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BipSMS handles workspace isolation, data ownership, and privacy.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            eyebrow="Legal"
            title="Privacy Policy"
            sub="Last updated: 2026"
            className="mb-8"
          />
          <div className="max-w-3xl rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8">
            <div className="space-y-5 text-sm leading-relaxed text-muted-foreground">
              <p>
                BipSMS respects your privacy and keeps each workspace isolated. You retain full
                ownership of your phone numbers, API keys, contacts, and conversation data.
              </p>
              <p>
                You may export or permanently delete your workspace data at any time from your
                account dashboard. For privacy inquiries, contact{" "}
                <a
                  href={`mailto:${CONTACT_INFO.supportEmail}`}
                  className="text-foreground underline underline-offset-4"
                >
                  {CONTACT_INFO.supportEmail}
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
