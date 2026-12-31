"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Lang = "id" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  pick: (idText: string, enText: string) => string;
}

const STORAGE_KEY = "javanica_lang_v1";
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "id" || saved === "en") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang, hydrated]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "id" ? "en" : "id"));

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      pick: (idText: string, enText: string) => (lang === "id" ? idText : enText),
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

/**
 * Compact editorial ID | EN language switcher pill
 */
export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={[
        "inline-flex items-center rounded-full border border-[#ebe0be]/30 bg-black/15 p-0.5 select-none",
        compact ? "text-[11px]" : "text-[12px]",
      ].join(" ")}
    >
      <button
        type="button"
        onClick={() => setLang("id")}
        aria-pressed={lang === "id"}
        className={[
          "px-2.5 py-1 rounded-full font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer leading-none",
          lang === "id"
            ? "bg-[#bd4800] text-white"
            : "text-[#ebe0be]/80 hover:text-white",
        ].join(" ")}
      >
        ID
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={[
          "px-2.5 py-1 rounded-full font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer leading-none",
          lang === "en"
            ? "bg-[#bd4800] text-white"
            : "text-[#ebe0be]/80 hover:text-white",
        ].join(" ")}
      >
        EN
      </button>
    </div>
  );
}
