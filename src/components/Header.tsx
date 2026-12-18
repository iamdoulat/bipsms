"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Globe, LogIn, Menu, Moon, Sun, X } from "lucide-react";
import { COPY, EXTERNAL_LINKS, NAV_ITEMS } from "@/lib/site-data";
import { useApp } from "./AppProvider";

export function Header() {
  const { theme, toggleTheme, lang, setLang } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const t = COPY[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? "border-border/80 bg-background/95 backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="mk-container flex h-16 items-center gap-2 lg:gap-6">
          {/* Left: Logo + Nav */}
          <Link href="/" className="inline-flex shrink-0 items-center gap-2.5" aria-label="BipSMS Home">
            <Image
              src="/logo.png"
              alt="BipSMS"
              width={132}
              height={36}
              priority
              className="h-7 w-auto object-contain"
            />
          </Link>

          <nav className="ms-2 hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex items-center rounded-md px-3 py-1.5 text-[13.5px] font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {lang === "bn" ? item.labelBn : item.label}
              </Link>
            ))}
          </nav>

          <div className="flex-1" />

          {/* Right: Controls + Auth CTAs */}
          <div className="flex items-center gap-1.5">
            {/* Language Switcher (Desktop) */}
            <div className="relative hidden lg:block">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                aria-label="Select language"
                className="inline-flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <Globe className="h-4 w-4" />
                <span>{lang === "en" ? "EN" : "BN"}</span>
                <ChevronDown className="h-3 w-3 opacity-70" />
              </button>

              {langOpen && (
                <div
                  className="absolute right-0 mt-1.5 w-36 rounded-md border border-border bg-popover p-1 shadow-lg"
                  onMouseLeave={() => setLangOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setLang("en");
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-accent ${
                      lang === "en" ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span>English</span>
                    {lang === "en" && <span>•</span>}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang("bn");
                      setLangOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded px-2.5 py-1.5 text-left text-xs transition-colors hover:bg-accent ${
                      lang === "bn" ? "font-semibold text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    <span>বাংলা</span>
                    {lang === "bn" && <span>•</span>}
                  </button>
                </div>
              )}
            </div>

            {/* Theme Toggle (Desktop) */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="hidden lg:inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Sign In (Desktop Ghost Button matching my.bipsms.com) */}
            <a
              href={EXTERNAL_LINKS.login}
              className="hidden lg:inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-[13px] font-medium text-foreground transition-colors hover:bg-accent"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t.signIn}</span>
            </a>

            {/* Mobile Menu Trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-foreground hover:bg-accent lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Get Started CTA (size sm matching my.bipsms.com) */}
            <a
              href={EXTERNAL_LINKS.register}
              className="inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3.5 text-[13px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <ArrowRight className="h-3.5 w-3.5" />
              <span>{t.getStarted}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[2147483647] flex justify-end bg-black/60 backdrop-blur-xs lg:hidden">
          <div className="flex h-full w-full max-w-xs flex-col border-l border-border bg-background p-5">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="text-sm font-semibold tracking-tight text-foreground">Menu</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="mt-4 flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {lang === "bn" ? item.labelBn : item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-6 border-t border-border pt-5">
              <div className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Language
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    lang === "en"
                      ? "border-foreground bg-accent text-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                    lang === "bn"
                      ? "border-foreground bg-accent text-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>

            <div className="mt-auto flex flex-col gap-3 border-t border-border pt-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted-foreground">Appearance</span>
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle theme"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-border px-3 text-xs font-medium text-foreground"
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-3.5 w-3.5" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" />
                      <span>Dark</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={EXTERNAL_LINKS.login}
                className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md border border-border bg-card text-sm font-medium text-foreground"
              >
                <LogIn className="h-4 w-4" />
                <span>{t.signIn}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
