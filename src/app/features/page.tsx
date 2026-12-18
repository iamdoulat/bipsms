import type { Metadata } from "next";
import React from "react";
import { Check } from "lucide-react";
import { EXTERNAL_LINKS, FEATURE_AREAS } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore 62 features across 6 areas: channels, shared inbox, visual flow builder, AI replies, campaigns, and developer API.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            as="h1"
            eyebrow="Features"
            title="62 Features Across 6 Areas"
            sub="Everything your team needs to connect channels, automate flows, collaborate in Messenger, and integrate with your stack."
            className="mb-10"
          />

          <div className="mk-hairline-grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {FEATURE_AREAS.map((group) => (
            <div key={group.area} className="mk-hairline-cell p-6">
              <h2 className="text-base font-semibold text-foreground">{group.area}</h2>
              <ul className="mt-4 space-y-2.5 text-xs text-muted-foreground">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

          <div className="mt-10 flex justify-center">
            <a
              href={EXTERNAL_LINKS.register}
              className="inline-flex h-11 items-center rounded-md bg-primary px-6 text-sm font-semibold text-primary-foreground"
            >
              Start Free on BipSMS
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
