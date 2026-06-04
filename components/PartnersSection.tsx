"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import { partners } from "@/data/competitions";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";
import { Backdrop } from "./ui/Backdrop";

function LogoChip({ name, logo }: { name: string; logo: string | null }) {
  return (
    <div className="flex h-24 w-52 shrink-0 items-center justify-center rounded-2xl glass px-4 transition-all duration-300 hover:-translate-y-1 hover:border-white/25">
      {logo ? (
        // Light chip keeps colored marks legible on the dark theme.
        <div className="flex h-full w-full items-center justify-center rounded-xl bg-white/95 px-5 py-4">
          <Image
            src={logo}
            alt={name}
            width={180}
            height={70}
            className="max-h-full w-auto object-contain"
          />
        </div>
      ) : (
        // ❗ Placeholder — add the official logo to /public/logos/supporters
        // and set its path in data/competitions.ts → partners[].logo.
        <span className="text-center font-display text-sm font-semibold uppercase tracking-wide text-white/60">
          {name}
        </span>
      )}
    </div>
  );
}

export function PartnersSection() {
  const { t } = useLanguage();
  // Duplicate the list so the -50% translate loops seamlessly.
  const loop = [...partners, ...partners];

  return (
    <section id="partners" className="relative section">
      <Backdrop variant="neon" />
      <div className="container-site">
        <SectionHeading
          eyebrow={t.partners.eyebrow}
          title={t.partners.title}
          lead={t.partners.lead}
          align="center"
        />
      </div>

      {/* Full-bleed auto-scrolling marquee (left → right). Pauses on hover. */}
      <Reveal className="mt-12">
        <div
          className="group relative overflow-hidden"
          aria-label={t.partners.title}
        >
          {/* edge fades */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ink to-transparent sm:w-32"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ink to-transparent sm:w-32"
          />
          <ul className="flex w-max animate-marquee-rtl gap-5 motion-reduce:animate-none group-hover:[animation-play-state:paused]">
            {loop.map((p, i) => (
              <li key={`${p.name}-${i}`} aria-hidden={i >= partners.length}>
                <LogoChip name={p.name} logo={p.logo} />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
