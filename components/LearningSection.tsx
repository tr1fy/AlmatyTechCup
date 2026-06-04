"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "./ui/Reveal";
import { Sparkle, Cpu, Zap } from "./ui/icons";

export function LearningSection() {
  const { t } = useLanguage();
  const l = t.learning;

  return (
    <section className="relative section overflow-hidden">
      <div className="container-site">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          {/* Text column */}
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
                <Sparkle className="h-3.5 w-3.5" />
                {l.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="heading text-4xl sm:text-5xl lg:text-6xl">
                {l.title}
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-2.5xl glass p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-neon/15 text-neon ring-1 ring-neon/30">
                    <Cpu className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-neon">
                    {l.goalTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                  {l.goalText}
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="rounded-2.5xl glass p-6 sm:p-7">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-lg bg-violet-600/30 text-violet-400 ring-1 ring-violet-500/40">
                    <Zap className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                    {l.envTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-white/70 sm:text-base">
                  {l.envText}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Image column */}
          <Reveal delay={120} className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 shadow-violet-glow sm:aspect-square lg:aspect-[4/5]">
              {/* ❗ Replace with an AI/robotics action photo when available. */}
              <Image
                src="/photos/teams-crowd.jpg"
                alt="Participants celebrating at a previous Almaty Tech Cup"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-violet-950/90 via-violet-950/20 to-transparent" />
              <div aria-hidden className="absolute inset-0 bg-grid-sm opacity-30 mix-blend-overlay" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl glass-strong p-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-neon text-violet-950">
                  <Sparkle className="h-5 w-5" />
                </span>
                <p className="font-display text-sm font-semibold uppercase tracking-wide text-white">
                  Age of AI · Almaty Arena
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
