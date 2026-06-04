"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CTAButton } from "./ui/CTAButton";
import { ArrowRight, Calendar, MapPin, Sparkle } from "./ui/icons";

// Championship start — 30 June 2026, local Almaty time.
const EVENT_DATE = new Date("2026-06-30T09:00:00+05:00").getTime();

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;
  const diff = Math.max(0, EVENT_DATE - now);
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export function Hero() {
  const { t } = useLanguage();
  const time = useCountdown();

  const units = [
    { key: "days", value: time?.days },
    { key: "hours", value: time?.hours },
    { key: "minutes", value: time?.minutes },
    { key: "seconds", value: time?.seconds },
  ] as const;

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16"
    >
      {/* Full-bleed event photo background */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <Image
          src="/photos/hero-celebration.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      {/* Dark purple cinematic overlay + grid */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-violet-950/85 via-violet-950/80 to-ink"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_60%_at_50%_30%,rgba(111,45,189,0.45),transparent_70%)]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-grid mask-fade opacity-40" />

      <div className="container-site relative flex flex-col items-center text-center">
        {/* Eyebrow badge */}
        <span className="mb-6 inline-flex animate-fade-in items-center gap-2 rounded-full glass-strong px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
          <Sparkle className="h-3.5 w-3.5" />
          {t.hero.eyebrow}
        </span>

        {/* Title lockup — official Age of AI logo */}
        <h1 className="flex flex-col items-center">
          <Image
            src="/logos/age-of-ai.png"
            alt="Almaty Tech Cup XII — Age of AI"
            width={1296}
            height={468}
            priority
            className="h-auto w-[min(640px,90vw)] drop-shadow-[0_10px_50px_rgba(111,45,189,0.55)]"
          />
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
          {t.hero.lead}
        </p>

        {/* Date + location meta */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-white/90">
            <Calendar className="h-4 w-4 text-neon" />
            {t.hero.dates}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-white/90">
            <MapPin className="h-4 w-4 text-neon" />
            {t.hero.location}
          </span>
        </div>

        {/* CTAs */}
        <div className="mt-9 flex flex-col flex-wrap items-center justify-center gap-3 sm:flex-row">
          <CTAButton
            href="#competitions"
            size="lg"
            icon={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
          >
            {t.cta.registerNow}
          </CTAButton>
          <CTAButton href="#competitions" size="lg" variant="secondary">
            {t.cta.viewCompetitions}
          </CTAButton>
        </div>

        {/* Countdown */}
        <div className="mt-12 w-full max-w-xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/50">
            {t.hero.countdownLabel}
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {units.map(({ key, value }) => (
              <div
                key={key}
                className="rounded-2xl glass-strong px-2 py-4 sm:py-5"
              >
                <div className="font-display text-3xl font-bold tabular-nums text-white sm:text-5xl">
                  {value === undefined ? "--" : pad(value)}
                </div>
                <div className="mt-1 text-[10px] font-medium uppercase tracking-widest text-white/50 sm:text-xs">
                  {t.hero.countdownUnits[key]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade into next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent"
      />
    </section>
  );
}
