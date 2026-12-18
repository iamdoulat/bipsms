"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import type { Language } from "@/lib/site-data";

type Theme = "dark" | "light";

interface AppContextValue {
  theme: Theme;
  toggleTheme: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const AppContext = createContext<AppContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  lang: "en",
  setLang: () => {},
});

const STORE_EVENT = "bipsms-prefs-change";

function subscribePrefs(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getThemeSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  return localStorage.getItem("bipsms-theme") === "light" ? "light" : "dark";
}

function getLangSnapshot(): Language {
  if (typeof window === "undefined") return "en";
  return localStorage.getItem("bipsms-lang") === "bn" ? "bn" : "en";
}

function getServerTheme(): Theme {
  return "dark";
}

function getServerLang(): Language {
  return "en";
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribePrefs, getThemeSnapshot, getServerTheme);
  const lang = useSyncExternalStore(subscribePrefs, getLangSnapshot, getServerLang);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("bipsms-theme", next);
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  const setLang = (nextLang: Language) => {
    localStorage.setItem("bipsms-lang", nextLang);
    window.dispatchEvent(new Event(STORE_EVENT));
  };

  return (
    <AppContext.Provider value={{ theme, toggleTheme, lang, setLang }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
