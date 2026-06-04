"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import { competitions } from "@/data/competitions";
import { CTAButton } from "./ui/CTAButton";
import { ArrowRight, Calendar, MapPin, Globe } from "./ui/icons";

const QUICK_LINKS = [
  { id: "about", href: "#about" },
  { id: "competitions", href: "#competitions" },
  { id: "partners", href: "#partners" },
  { id: "gallery", href: "#gallery" },
] as const;

// Social placeholders — replace with real profile URLs when available.
const SOCIALS = ["Instagram", "Telegram", "YouTube", "LinkedIn"];

export function Footer() {
  const { t, pick } = useLanguage();
  const f = t.footer;

  return (
    <footer
      id="footer"
      className="relative overflow-hidden border-t border-white/10 bg-violet-950/60"
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-fade opacity-30" />
      <div
        aria-hidden
        className="absolute -bottom-32 left-1/2 -z-10 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[130px]"
      />

      {/* CTA banner */}
      <div className="container-site pt-16">
        <div className="flex flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-700/40 to-violet-950/40 px-6 py-12 text-center backdrop-blur-xl sm:px-12">
          <Image
            src="/logos/age-of-ai.png"
            alt="Almaty Tech Cup XII — Age of AI"
            width={1296}
            height={468}
            className="h-auto w-[min(440px,82vw)]"
          />
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm text-white/80">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-neon" /> {t.hero.dates}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-neon" /> {t.hero.location}
            </span>
          </div>
          <CTAButton
            href="#competitions"
            size="lg"
            icon={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
          >
            {t.cta.registerNow}
          </CTAButton>
        </div>
      </div>

      {/* Footer columns */}
      <div className="container-site grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="flex flex-col gap-4 lg:col-span-1">
          <Image
            src="/logos/event-logo.png"
            alt="Almaty Tech Cup XII — Age of AI"
            width={180}
            height={152}
            className="h-20 w-auto"
          />
          <p className="text-sm leading-relaxed text-white/55">{f.tagline}</p>
        </div>

        {/* Quick links */}
        <nav aria-label={f.quickLinks}>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            {f.quickLinks}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={l.href}
                  className="text-sm text-white/70 transition-colors hover:text-neon"
                >
                  {t.nav[l.id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Competition shortcuts */}
        <nav aria-label={f.competitions}>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            {f.competitions}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {competitions.slice(0, 6).map((c) => (
              <li key={c.id}>
                <a
                  href={c.registrationUrl ?? "#registration"}
                  target={c.registrationUrl ? "_blank" : undefined}
                  rel={c.registrationUrl ? "noopener noreferrer" : undefined}
                  className="text-sm text-white/70 transition-colors hover:text-neon"
                >
                  {pick(c.name)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact + social */}
        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            {f.contactTitle}
          </h3>
          <p className="text-sm leading-relaxed text-white/55">{f.contactNote}</p>
          <a
            href={`mailto:${f.placeholderEmail}`}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-neon transition-colors hover:text-neon-soft"
          >
            <Globe className="h-4 w-4" />
            {f.placeholderEmail}
          </a>

          <h3 className="mb-3 mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
            {f.followUs}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => (
              <li key={s}>
                {/* Replace "#" with real social URLs. */}
                <a
                  href="#"
                  aria-label={s}
                  className="inline-flex rounded-full glass px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-neon/40 hover:text-white"
                >
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-white/45">
            © {2026} Almaty Tech Cup XII — Age of AI. {f.rights}
          </p>
          <a
            href="#top"
            className="text-xs font-semibold uppercase tracking-wide text-white/60 transition-colors hover:text-neon"
          >
            {t.cta.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
