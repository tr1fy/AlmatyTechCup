"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { LOCALES, LOCALE_LABELS } from "@/i18n/messages";

/**
 * Segmented KZ / RU / EN switcher. Changing it re-renders all localized
 * content site-wide through the LanguageProvider context.
 */
export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md ${className}`}
    >
      {LOCALES.map((code) => {
        const active = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            aria-label={LOCALE_LABELS[code].full}
            className={`relative rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition-colors duration-200 ${
              active
                ? "bg-neon text-violet-950"
                : "text-white/55 hover:text-white"
            }`}
          >
            {LOCALE_LABELS[code].short}
          </button>
        );
      })}
    </div>
  );
}
