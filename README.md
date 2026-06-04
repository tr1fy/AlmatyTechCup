# Almaty Tech Cup XII — Age of AI

A premium, multilingual (Kazakh / Russian / English) event website for **Almaty Tech Cup XII: Age of AI** — Central Asia's largest STEM, robotics and AI championship.

- **Dates:** 30 June – 1 July 2026
- **Venue:** Almaty Arena
- **Scale:** 3000+ participants · 14 disciplines · 10 000+ guests · 5 countries

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS**.

---

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

---

## Design language

A futuristic AI/STEM aesthetic taken directly from the `AlmatyTechCupXII` design deck:

| Token | Value | Usage |
|-------|-------|-------|
| Primary purple | `#6f2dbd` (`violet-600`) | gradients, glows, brand |
| Accent neon green | `#7CFF8A` (`neon`) | CTAs, highlights, stats |
| Base | `#07040f` (`ink`) | page background |
| Display font | **Oswald** (condensed, uppercase) | headings |
| Body font | **Inter** | copy |

Signature treatments: cinematic full-bleed photo hero with dark purple overlay, technical grid backgrounds, glassmorphism cards (`rounded-2xl` + `backdrop-blur` + translucent borders), neon-accented competition cards with image overlays, animated stat counters, and scroll-reveal motion (all motion respects `prefers-reduced-motion`).

---

## Project structure

```
app/
  layout.tsx          # Root layout, fonts, SEO + Open Graph metadata
  page.tsx            # Single-page assembly of all sections
  globals.css         # Tailwind layers + custom utilities (grid, glass, gradients)
components/
  Header.tsx          # Sticky nav + mobile drawer + language switcher + CTA
  LanguageSwitcher.tsx# KZ / RU / EN segmented control
  Hero.tsx            # Cinematic hero + live countdown
  StatsSection.tsx    # Animated count-up stat cards
  MissionSection.tsx  # Mission + 5 value cards
  LearningSection.tsx # "This is an AI competition" (goal + environment)
  CompetitionsSection.tsx
  CompetitionCard.tsx # Reusable image/overlay card with Rules + Registration
  RegistrationSection.tsx # Responsive table (desktop) / cards (mobile)
  PartnersSection.tsx
  GallerySection.tsx  # Masonry collage with captions
  Footer.tsx          # CTA banner + links + contacts + socials
  ui/                 # CTAButton, SectionHeading, Reveal, Backdrop, icons
data/
  competitions.ts     # SINGLE source of truth: competitions, links, stats, partners
i18n/
  messages.ts         # All UI translations (kk / ru / en)
  LanguageProvider.tsx# Client-side locale context (default: Kazakh)
public/
  photos/             # Event photography (web-optimised)
  logos/              # Program / partner logos
```

---

## Internationalisation

- Three languages: **Kazakh (`kk`, default), Russian (`ru`), English (`en`)**.
- A lightweight React context (`i18n/LanguageProvider.tsx`) holds the active locale, persists it to `localStorage`, honours a matching browser language on first visit, and keeps `<html lang>` in sync.
- UI strings live in [`i18n/messages.ts`](i18n/messages.ts). Competition-specific localised content lives alongside its data in [`data/competitions.ts`](data/competitions.ts) as `Localized<>` (`{ kk, ru, en }`) values.
- The `KZ / RU / EN` switcher in the header (and mobile drawer) re-renders **all** content instantly.

To edit copy, change the strings in those two files — no component edits required.

---

## Customising content & assets

Everything data-driven flows from **`data/competitions.ts`**:

- **Add / edit a competition** → append to the `competitions` array (main grid) or `additionalTracks` (emerging tracks). Provide `name`, `tagline`, `description` in all three languages plus `rulesUrl` / `registrationUrl`.
- **Missing rules or registration link** → set the field to `null`; the UI automatically shows **“Coming soon”** and a muted status. All real links open in a new tab (`target="_blank"`).
- **Stats** → edit the `stats` array.
- **Partners** → edit the `partners` array.

### Replacing placeholder media

Search the code for `❗` comments — they flag every placeholder:

- **Photos** → `public/photos/`. Card/gallery photos are reused from previous editions; replace with discipline-specific imagery. Update paths in `data/competitions.ts` (`image`) and `components/GallerySection.tsx` (`TILES`).
- **Logos** → `public/logos/`. Program logos (FIRST, Alem, WSO, Future Race, Battle of Bots, ABU Robocon, RoboCup, Hour of AI) are included. Drop official files for **USTEM Foundation**, **Almaty Daryny**, **Almaty City** and **PASCO** into `public/logos/` and set their paths in `partners[].logo` (currently `null` → renders as a text placeholder).
- **Social links** → `components/Footer.tsx` (`SOCIALS`, currently `#`).
- **Contact email** → `i18n/messages.ts` → `footer.placeholderEmail`.

---

## SEO & sharing

- Per-language friendly `<title>` / `<meta description>` defined in `app/layout.tsx`, with `alternates.languages` hints for `kk` / `ru` / `en`.
- Open Graph + Twitter card metadata (image: `public/photos/hero-celebration.jpg`) for rich link previews.
- Update `SITE_URL` in `app/layout.tsx` before deploying.

---

## Accessibility & responsiveness

- Semantic HTML, labelled landmarks, `aria-label`s on icon-only controls, visible focus rings, keyboard-navigable nav and tables.
- SVG icon set only — no emoji.
- Mobile-first, verified with no horizontal overflow from 375 px up to desktop; competition grid collapses 3 → 2 → 1 columns; the registration table becomes stacked cards on mobile.
- All animations honour `prefers-reduced-motion`.

---

## Notes

- Rule and registration links are taken verbatim from the official brief and are not modified. No official rules content is invented; unknown items display “Coming soon”.
- Deploy-ready on Vercel (`framework: nextjs`, zero config).
