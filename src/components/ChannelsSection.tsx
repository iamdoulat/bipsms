"use client";

import React from "react";
import {
  AtSign,
  Globe,
  Mail,
  MessageCircle,
  MessageSquareText,
  Music2,
  Send,
  Smartphone,
  Star,
} from "lucide-react";
import { CHANNELS, CHANNEL_COLORS, COPY, WORKS_WITH } from "@/lib/site-data";
import { useApp } from "./AppProvider";
import { SectionHead } from "./SectionHead";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Smartphone,
  Send,
  MessageSquareText,
  MessageCircle,
  AtSign,
  Music2,
  Star,
  Mail,
  Globe,
};

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.5-3.91 3.77-3.91 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.45 2.91h-2.33V22c4.78-.76 8.44-4.92 8.44-9.94Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const BRAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
};

function ChannelIcon({ name, className }: { name: string; className?: string }) {
  const Icon = BRAND_ICONS[name] ?? ICONS[name] ?? Globe;
  return <Icon className={className} />;
}

export function ChannelsSection() {
  const { lang } = useApp();
  const t = COPY[lang];

  return (
    <section id="channels" className="relative pt-4 pb-14 sm:pt-6 sm:pb-16 lg:pt-6 lg:pb-20">
      <div className="mk-container">
        <SectionHead
          eyebrow={t.channelsPennant}
          title={t.channelsTitle}
          sub={t.channelsSub}
        />

        <div className="mk-grid-channels mk-channel-cells">
          {CHANNELS.map((ch) => {
            const color = CHANNEL_COLORS[ch.channel] ?? "var(--mk-accent)";
            return (
              <div
                key={ch.id}
                className="mk-channel-cell"
                style={
                  {
                    "--span-phone": ch.span.phone,
                    "--span-tablet": ch.span.tablet,
                    "--span-desktop": ch.span.desktop,
                  } as React.CSSProperties
                }
              >
                <div
                  data-channel-icon
                  className="mb-3 flex size-9 items-center justify-center rounded-lg bg-mk-accent/10 text-mk-accent"
                  style={{
                    color,
                    background: `color-mix(in oklab, ${color} 12%, transparent)`,
                  }}
                >
                  <ChannelIcon name={ch.icon} className="size-[18px]" />
                </div>
                <h3 className="text-[14px] font-semibold">{ch.name}</h3>
                <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                  {ch.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="me-2 text-muted-foreground">Works With</span>
          {WORKS_WITH.map((item) => (
            <span key={item.logo} className="mk-label inline-flex items-center gap-1.5">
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
              {item.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
