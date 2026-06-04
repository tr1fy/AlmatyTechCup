"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Backdrop } from "./ui/Backdrop";
import { valueIcons } from "./ui/icons";

const VALUE_KEYS = [
  "humanCapital",
  "globalStandards",
  "economicImpact",
  "innovation",
  "catalyst",
] as const;

export function MissionSection() {
  const { t } = useLanguage();
  const values = t.mission.values;

  return (
    <section id="about" className="relative section">
      <Backdrop variant="violet" />
      <div className="container-site">
        <SectionHeading
          eyebrow={t.mission.eyebrow}
          title={t.mission.title}
          lead={t.mission.lead}
          titleClassName="text-gradient-violet"
        />

        {/* Value cards: first is wide/featured, rest in a responsive grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VALUE_KEYS.map((key, i) => {
            const Icon = valueIcons[key];
            const featured = i === 0;
            return (
              <Reveal
                key={key}
                delay={i * 70}
                className={featured ? "sm:col-span-2 lg:col-span-1 lg:row-span-2" : ""}
              >
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2.5xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40 sm:p-7 ${
                    featured
                      ? "bg-gradient-to-br from-violet-700/40 via-violet-800/30 to-violet-950/40"
                      : "bg-white/[0.04]"
                  } backdrop-blur-xl`}
                >
                  <span className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl bg-neon/15 text-neon ring-1 ring-neon/30 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white sm:text-2xl">
                    {values[key].title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
                    {values[key].text}
                  </p>
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-neon/5 blur-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
