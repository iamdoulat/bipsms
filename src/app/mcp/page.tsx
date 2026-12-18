import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  KeyRound,
  Link2,
  Megaphone,
  MessageSquare,
  Send,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { EXTERNAL_LINKS } from "@/lib/site-data";
import { PennantBadge } from "@/components/PennantBadge";
import { SectionHead } from "@/components/SectionHead";
import { PixelTileField } from "@/components/PixelTileField";

export const metadata: Metadata = {
  title: "MCP Server",
  description:
    "Connect Claude, ChatGPT, Cursor, and AI agents to your BipSMS workspace using the Model Context Protocol (MCP).",
  alternates: { canonical: "/mcp" },
};

const HOW_IT_WORKS = [
  {
    step: "01",
    icon: Link2,
    title: "Connect Your Assistant",
    description:
      "Add the MCP server URL to your AI assistant. MCP is the open protocol that connects assistants to workspace tools.",
  },
  {
    step: "02",
    icon: ShieldCheck,
    title: "Choose Its Access",
    description:
      "Sign in, select your workspace and review permissions. Start with read-only access and enable writes only when needed.",
  },
  {
    step: "03",
    icon: MessageSquare,
    title: "Ask in Your Own Words",
    description:
      "Find a contact, review conversations or prepare a campaign draft. Available tools follow your plan, role and connection permissions.",
  },
];

const READ_TOOLS = [
  "Account and credits",
  "Usage",
  "Connections",
  "Contacts",
  "Find a contact",
  "Get a contact",
  "Groups",
  "Tags",
  "Conversations",
  "Get a conversation",
  "Conversation messages",
  "Campaigns",
  "Get a campaign",
  "Campaign results",
  "Devices",
  "Get a device",
  "Rates",
];

const WRITE_TOOLS = [
  "Create a contact",
  "Update a contact",
  "Create a tag",
  "Tag contacts",
  "Create a campaign draft",
];

const SEND_TOOLS = [
  "Send an SMS",
  "Send a WhatsApp message",
  "Send a WABA message",
  "Reply in a conversation",
];

export default function McpPage() {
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
            <PennantBadge label="AI, Connected" />
          </div>
          <h1 className="mx-auto mt-5 tracking-display text-[clamp(26px,4.2vw,48px)] font-bold leading-[1.08] text-foreground lg:whitespace-nowrap">
            Your AI Assistant Meets BipSMS
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            Connect AI assistants like Claude and ChatGPT to your workspace. Work with your
            contacts, conversations and messaging tools from a chat.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={EXTERNAL_LINKS.register}
              className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <span>Get Started</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex h-10 items-center rounded-md border border-border bg-card px-5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              View Plans
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <SectionHead
            eyebrow="How It Works"
            title="From Conversation to Action"
            className="mb-10"
          />

          <div className="grid gap-4 md:grid-cols-3">
            {HOW_IT_WORKS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="rounded border border-border bg-secondary/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-sm font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Setup */}
      <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <SectionHead
            eyebrow="Setup"
            title="One URL for Your Workspace Tools"
            sub="Use this MCP Server URL when adding a connection:"
            className="mb-6"
          />

          <div className="rounded-[var(--radius)] border border-border bg-card px-4 py-3.5 font-mono text-xs text-foreground sm:text-sm">
            https://my.bipsms.com/mcp
          </div>
          <p className="mt-2.5 text-xs text-muted-foreground">
            Remote assistants need a publicly reachable HTTPS URL. Client availability depends on
            your assistant plan and workspace settings.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <span>Connect Claude</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Use a remote connector in Claude on the web or Claude Desktop.
              </p>
              <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-foreground">
                <li>
                  1. Open Customize, then Connectors. Select Add and Add custom connector.
                </li>
                <li>
                  2. Name the connector BipSMS and paste the MCP Server URL above.
                </li>
                <li>
                  3. Choose Sign in now and Register automatically. Open the connector, select
                  Connect and sign in to your workspace.
                </li>
                <li>
                  4. Keep Read Only to start, select Allow, then enable the connector in your
                  conversation.
                </li>
              </ol>
              <a
                href={EXTERNAL_LINKS.register}
                className="mt-5 inline-block text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
              >
                Claude Setup Guide
              </a>
            </div>

            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-muted-foreground" />
                <span>Connect ChatGPT</span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Add a custom MCP server in ChatGPT. Your workspace may require admin approval.
              </p>
              <ol className="mt-4 space-y-2.5 text-xs leading-relaxed text-foreground">
                <li>
                  1. Open Customize, then Plugins. Select Add and Add custom MCP server.
                </li>
                <li>
                  2. Enter a name and description, then paste the MCP Server URL above.
                </li>
                <li>
                  3. Choose OAuth with automatic registration, confirm the warning and create the
                  plugin. Continue and sign in to your workspace.
                </li>
                <li>
                  4. Keep Read Only to start and select Allow. Select the plugin in a new
                  conversation.
                </li>
              </ol>
              <a
                href={EXTERNAL_LINKS.register}
                className="mt-5 inline-block text-xs font-medium text-foreground underline underline-offset-4 hover:text-muted-foreground"
              >
                ChatGPT Setup Guide
              </a>
            </div>
          </div>

          <div className="mt-4 rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <span>Connect With an API Key</span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              For clients that support request headers, open API Keys in your workspace, create a
              key with the MCP preset and choose only the permissions you need. Copy it once and
              store it privately.
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Set the Authorization header to Bearer followed by your API key. Use the MCP Server
              URL above. Never paste your key into a chat or a public URL.
            </p>
            <a
              href={EXTERNAL_LINKS.register}
              className="mt-4 inline-flex h-9 items-center rounded-md border border-border bg-secondary/60 px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent"
            >
              Open API Keys
            </a>
          </div>
        </div>
      </section>

      {/* Workspace Tools */}
      <section className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
        <div className="mk-container">
          <SectionHead
            eyebrow="Workspace Tools"
            title="What Your Assistant Can Do"
            sub="Your assistant can only use the tools your installed channels, plan, role and permissions allow. Sending always needs your approval."
            className="mb-10"
          />

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Users className="h-4 w-4 text-muted-foreground" />
                <span>Look Things Up</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Account, usage, contacts, conversations, campaigns, devices and rates.
              </p>
              <ul className="mt-5 space-y-2.5">
                {READ_TOOLS.map((tool) => (
                  <li key={tool} className="flex items-center gap-2.5 text-xs text-foreground">
                    <span className="inline-flex w-11 shrink-0 justify-center rounded border border-border bg-secondary/50 py-0.5 font-mono text-[10px] text-muted-foreground">
                      READ
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Megaphone className="h-4 w-4 text-muted-foreground" />
                <span>Make Changes</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Update contacts and tags, and create campaign drafts for a person to launch.
              </p>
              <ul className="mt-5 space-y-2.5">
                {WRITE_TOOLS.map((tool) => (
                  <li key={tool} className="flex items-center gap-2.5 text-xs text-foreground">
                    <span className="inline-flex w-11 shrink-0 justify-center rounded border border-border bg-secondary/50 py-0.5 font-mono text-[10px] text-muted-foreground">
                      WRITE
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Send className="h-4 w-4 text-muted-foreground" />
                <span>Send Messages</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                Send texts, WhatsApp messages and replies when sending is allowed.
              </p>
              <ul className="mt-5 space-y-2.5">
                {SEND_TOOLS.map((tool) => (
                  <li key={tool} className="flex items-center gap-2.5 text-xs text-foreground">
                    <span className="inline-flex w-11 shrink-0 justify-center rounded border border-border bg-secondary/50 py-0.5 font-mono text-[10px] text-muted-foreground">
                      SEND
                    </span>
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Security / Control */}
      <section className="relative py-14 sm:py-16 lg:py-20">
        <div className="mk-container">
          <div className="mx-auto max-w-2xl rounded-[var(--radius)] border border-border bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-foreground/25 hover:shadow-lg hover:shadow-black/15 sm:p-8">
            <div className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-foreground sm:text-xl">
              <ShieldCheck className="h-5 w-5 text-foreground" />
              <h2>You Control the Connection</h2>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Scoped API keys and workspace permissions keep access limited. Start read-only,
              review changes and approve sending separately. Campaign tools create drafts for a
              person to launch in the dashboard.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              Revoke API keys from API Keys or disconnect an OAuth app from Connected Apps at any
              time. Your workspace permissions and plan continue to apply to every request.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={EXTERNAL_LINKS.register}
                className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span>Create Account</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/pricing"
                className="inline-flex h-10 items-center rounded-md border border-border bg-secondary/60 px-5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
              >
                View Plans
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
