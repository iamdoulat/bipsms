"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { CONTACT_INFO, EXTERNAL_LINKS } from "@/lib/site-data";
import { SectionHead } from "@/components/SectionHead";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="mk-main">
      <section className="relative pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24">
        <div className="mk-container">
          <SectionHead
            as="h1"
            eyebrow="Contact"
            title="Let's Talk"
            sub="Have a question about SMS, WABA, Android gateways, or enterprise volume? Get in touch with our team."
            className="mb-10"
          />

          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* Contact Details */}
            <div className="mk-hairline-grid grid-cols-1 lg:col-span-5">
              <div className="mk-hairline-cell p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span>Email</span>
                </div>
                <div className="mt-3.5 space-y-1.5 text-sm">
                  <p className="text-foreground">
                    <span className="text-muted-foreground">Sales: </span>
                    <a
                      href={`mailto:${CONTACT_INFO.salesEmail}`}
                      className="font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {CONTACT_INFO.salesEmail}
                    </a>
                  </p>
                  <p className="text-foreground">
                    <span className="text-muted-foreground">Support: </span>
                    <a
                      href={`mailto:${CONTACT_INFO.supportEmail}`}
                      className="font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground"
                    >
                      {CONTACT_INFO.supportEmail}
                    </a>
                  </p>
                </div>
              </div>

              <div className="mk-hairline-cell p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span>Phone &amp; WhatsApp</span>
                </div>
                <div className="mt-3.5 space-y-1 text-sm">
                  <p className="font-medium text-foreground">{CONTACT_INFO.primaryPhone}</p>
                  <p className="text-muted-foreground">{CONTACT_INFO.secondaryPhone}</p>
                </div>
                <a
                  href={EXTERNAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-9 items-center gap-2 rounded-md border border-border bg-secondary/60 px-3.5 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-emerald-500" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>

              <div className="mk-hairline-cell p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground">
                    <Clock className="h-3.5 w-3.5" />
                  </span>
                  <span>Business Hours</span>
                </div>
                <p className="mt-3.5 text-sm text-foreground">{CONTACT_INFO.hours}</p>
              </div>

              <div className="mk-hairline-cell p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-muted-foreground">
                  <span className="inline-flex size-7 items-center justify-center rounded-md border border-border bg-secondary/60 text-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span>Office</span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-muted-foreground">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="rounded-[var(--radius)] border border-border bg-card p-6 sm:p-8 lg:col-span-7">
              {submitted ? (
                <div className="flex min-h-[360px] flex-col items-center justify-center py-10 text-center">
                  <span className="mb-4 inline-flex size-11 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <CheckCircle2 className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-semibold text-foreground">Message Received</h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                    Thank you for contacting BipSMS. Our team will reply to your email shortly, or
                    you can use the live chat widget in the bottom-right corner.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-6 inline-flex h-9 items-center rounded-md border border-border bg-secondary/60 px-4 text-xs font-medium text-foreground transition-colors hover:bg-accent"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="border-b border-border pb-4">
                    <h2 className="text-base font-semibold text-foreground">Send us a message</h2>
                    <p className="mt-1 text-xs text-muted-foreground">
                      We typically respond within a few business hours.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-foreground">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        data-lpignore="true"
                        required
                        placeholder="Jordan Lee"
                        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:ring-1 focus:ring-ring"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-foreground">
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        data-lpignore="true"
                        required
                        placeholder="you@company.com"
                        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:ring-1 focus:ring-ring"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-foreground">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      data-lpignore="true"
                      required
                      placeholder="Enterprise volume, WABA setup, or Android gateway"
                      className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:ring-1 focus:ring-ring"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-foreground">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      data-lpignore="true"
                      required
                      placeholder="Tell us about your messaging volume and channels..."
                      className="w-full rounded-md border border-input bg-background p-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-foreground/40 focus:ring-1 focus:ring-ring"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex h-10 items-center gap-2 rounded-md bg-primary px-5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                    >
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
