"use client";

import Image from "next/image";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Localized } from "@/i18n/messages";
import { SectionHeading } from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

// Collage tiles. ❗ Photos are placeholders from previous editions — swap files
// in /public/photos to refresh the gallery. `span` controls the masonry layout.
interface Tile {
  src: string;
  caption: Localized;
  span: string;
}

const TILES: Tile[] = [
  {
    src: "/photos/gallery-1.jpg",
    caption: { kk: "Жеңіс салтанаты", ru: "Церемония награждения", en: "Award ceremony" },
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/photos/gallery-portrait-1.jpg",
    caption: { kk: "Командалар мен тулар", ru: "Команды с флагами", en: "Teams with flags" },
    span: "sm:row-span-2",
  },
  {
    src: "/photos/gallery-2.jpg",
    caption: { kk: "Алаңдағы роботтар", ru: "Роботы на поле", en: "Robots on the field" },
    span: "",
  },
  {
    src: "/photos/gallery-3.jpg",
    caption: { kk: "Дрон ұшулары", ru: "Полёты дронов", en: "Drone flights" },
    span: "",
  },
  {
    src: "/photos/gallery-4.jpg",
    caption: { kk: "Шайқас роботтары", ru: "Боевые роботы", en: "Battle bots" },
    span: "sm:col-span-2",
  },
  {
    src: "/photos/gallery-portrait-2.jpg",
    caption: { kk: "Студенттер мен менторлар", ru: "Студенты и менторы", en: "Students and mentors" },
    span: "sm:row-span-2",
  },
  {
    src: "/photos/gallery-5.jpg",
    caption: { kk: "Жарыс көліктері", ru: "Гоночные болиды", en: "Racing vehicles" },
    span: "sm:col-span-2",
  },
  {
    src: "/photos/teams-crowd.jpg",
    caption: { kk: "Чемпионат энергиясы", ru: "Энергия чемпионата", en: "Championship energy" },
    span: "",
  },
];

export function GallerySection() {
  const { t, pick } = useLanguage();

  return (
    <section id="gallery" className="relative section">
      <div className="container-site">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          lead={t.gallery.lead}
        />

        <Reveal className="mt-10">
          <div className="grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[180px] sm:grid-cols-4">
            {TILES.map((tile, i) => (
              <figure
                key={i}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${tile.span}`}
              >
                <Image
                  src={tile.src}
                  alt={pick(tile.caption)}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[800ms] ease-out group-hover:scale-110"
                />
                {/* Subtle depth overlay only — no caption text on the photos. */}
                <div className="absolute inset-0 bg-gradient-to-t from-violet-950/40 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-40" />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-grid-sm opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-30"
                />
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
