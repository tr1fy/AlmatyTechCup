"use client";

// ---------------------------------------------------------------------------
// Lightweight client-side i18n. A React context holds the active locale,
// persists it to localStorage, keeps <html lang> in sync, and exposes the
// matching message bundle plus a `pick()` helper for Localized<> values.
// Default language: Kazakh (kk).
// ---------------------------------------------------------------------------

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_LOCALE,
  LOCALES,
  messages,
  type Locale,
  type Localized,
  type Messages,
} from "./messages";

const STORAGE_KEY = "atc-locale";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Messages;
  /** Resolve a Localized<T> value to the active locale. */
  pick: <T>(value: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  // Restore persisted choice on mount (and honour a matching browser language).
  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (stored && LOCALES.includes(stored)) {
      setLocaleState(stored);
      return;
    }
    const browser = window.navigator.language.slice(0, 2) as Locale;
    if (LOCALES.includes(browser)) setLocaleState(browser);
  }, []);

  // Keep the document language attribute accurate for a11y / SEO.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<LanguageContextValue>(() => {
    const current = locale;
    return {
      locale: current,
      setLocale,
      t: messages[current],
      pick: (v) => v[current],
    };
  }, [locale, setLocale]);

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
