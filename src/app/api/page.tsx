import type { Metadata } from "next";
import React from "react";
import { EXTERNAL_LINKS } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "Developer API",
  description:
    "Send SMS, WABA, WhatsApp, and omnichannel messages from your backend with scoped API keys and signed webhooks.",
  alternates: { canonical: "/api" },
};

export default function ApiPage() {
  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            as="h1"
            eyebrow="Developer API"
            title="REST API & Signed Webhooks"
            sub="Send SMS, WABA, WhatsApp, and omnichannel messages from your backend with scoped API tokens and real-time signed webhook events."
            className="mb-10"
          />

          <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-lg border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-foreground">Scoped API Keys</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Create workspace-scoped Bearer tokens with granular permissions for sending,
                reading threads, or managing contacts.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-foreground">Signed Webhooks</h2>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Verify HMAC-SHA256 signatures on inbound messages, delivery receipts, and flow
                events.
              </p>
            </div>
            <a
              href={EXTERNAL_LINKS.register}
              className="inline-flex h-10 items-center rounded-md bg-primary px-4 text-xs font-semibold text-primary-foreground"
            >
              Generate API Key in Workspace
            </a>
          </div>

          <div className="overflow-hidden rounded-lg border border-border bg-card lg:col-span-7">
            <div className="border-b border-border bg-muted/40 px-4 py-2.5 font-mono text-xs text-muted-foreground">
              POST https://my.bipsms.com/api/v1/messages
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-foreground">
{`curl -X POST https://my.bipsms.com/api/v1/messages \\
  -H "Authorization: Bearer bipsms_live_xxxxxxxx" \\
  -H "Content-Type: application/json" \\
  -d '{
    "channel": "sms",
    "to": "+14155550132",
    "message": "Your BipSMS verification code is 482910."
  }'`}
            </pre>
          </div>
          </div>
        </div>
      </section>
    </div>
  );
}
