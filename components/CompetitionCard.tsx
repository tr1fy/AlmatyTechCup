"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Competition } from "@/data/competitions";
import { FileText, Pen, ArrowRight } from "./ui/icons";

export function CompetitionCard({
  competition: c,
  compact = false,
}: {
  competition: Competition;
  compact?: boolean;
}) {
  const { t, pick } = useLanguage();
  const accent = c.accent === "neon" ? "neon" : "violet";

  const list = c.formats ? pick(c.formats) : c.skills ? pick(c.skills) : null;
  const listLabel = c.formats
    ? t.competitions.formatsLabel
    : t.competitions.skillsLabel;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2.5xl border border-white/10 bg-violet-950/40 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-white/25 hover:shadow-violet-glow">
      {/* Image header with overlay */}
      <div className={`relative ${compact ? "h-40" : "h-48 sm:h-52"} w-full overflow-hidden`}>
        <Image
          src={c.image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className={`object-cover ${c.imagePosition ?? "object-center"} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-violet-950 via-violet-950/55 to-violet-950/10" />
        <div
          aria-hidden
          className={`absolute inset-0 opacity-60 mix-blend-overlay bg-gradient-to-tr ${
            accent === "neon" ? "from-neon/20" : "from-violet-600/40"
          } to-transparent`}
        />

        {/* Program logo chip */}
        {c.logo && (
          <div className="absolute right-3 top-3 grid h-12 w-12 place-items-center rounded-xl bg-white/95 p-1.5 shadow-lg ring-1 ring-black/5">
            <Image
              src={c.logo}
              alt={pick(c.name)}
              width={40}
              height={40}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {/* Title pinned to bottom of image */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-tight text-white sm:text-2xl">
            {pick(c.name)}
          </h3>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        {c.category && (
          <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/70 ring-1 ring-white/10">
            {t.competitions.ageLabel}: {pick(c.category)}
          </span>
        )}

        <p className="text-sm leading-relaxed text-white/65">
          {pick(c.description)}
        </p>

        {/* Formats / skills list */}
        {list && (
          <div className="mt-4">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
              {listLabel}
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {list.map((item) => (
                <li
                  key={item}
                  className="rounded-md bg-white/5 px-2 py-1 text-[11px] font-medium leading-tight text-white/75 ring-1 ring-white/10"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <div className="mt-5 flex flex-wrap gap-2 pt-1">
          {c.rulesUrl ? (
            <a
              href={c.rulesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:border-neon/40 hover:bg-white/10"
            >
              <FileText className="h-3.5 w-3.5" />
              {t.cta.rules}
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-white/40">
              <FileText className="h-3.5 w-3.5" />
              {t.cta.comingSoon}
            </span>
          )}

          {c.registrationUrl ? (
            <a
              href={c.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center gap-1.5 rounded-full bg-neon px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-violet-950 transition-all hover:bg-neon-soft"
            >
              <Pen className="h-3.5 w-3.5" />
              {t.cta.registration}
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-wide text-white/40">
              {t.cta.comingSoon}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
