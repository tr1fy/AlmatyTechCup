"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { competitions, additionalTracks } from "@/data/competitions";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Backdrop } from "./ui/Backdrop";
import { CompetitionCard } from "./CompetitionCard";

export function CompetitionsSection() {
  const { t } = useLanguage();

  return (
    <section id="competitions" className="relative section">
      <Backdrop variant="mixed" />
      <div className="container-site">
        <SectionHeading
          eyebrow={t.competitions.eyebrow}
          title={t.competitions.title}
          lead={t.competitions.lead}
        />

        {/* Main disciplines */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {competitions.map((c, i) => (
            <Reveal key={c.id} delay={(i % 3) * 80}>
              <CompetitionCard competition={c} />
            </Reveal>
          ))}
        </div>

        {/* Additional / emerging tracks */}
        <div className="mt-16">
          <Reveal>
            <div className="mb-6 flex flex-col gap-1">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
                {t.competitions.additionalTitle}
              </h3>
              <p className="text-sm text-white/55 sm:text-base">
                {t.competitions.additionalLead}
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {additionalTracks.map((c, i) => (
              <Reveal key={c.id} delay={(i % 4) * 70}>
                <CompetitionCard competition={c} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
