"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { CTAButton } from "./ui/CTAButton";
import { Menu, Close, ArrowRight } from "./ui/icons";

const NAV_IDS = [
  "about",
  "competitions",
  "registration",
  "rules",
  "partners",
  "gallery",
  "contacts",
] as const;

// Map each nav item to the section it scrolls to.
const NAV_TARGET: Record<(typeof NAV_IDS)[number], string> = {
  about: "#about",
  competitions: "#competitions",
  registration: "#competitions",
  rules: "#competitions",
  partners: "#partners",
  gallery: "#gallery",
  contacts: "#footer",
};

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-violet-950/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-site flex h-[72px] items-center justify-between gap-4">
        {/* Event logo */}
        <a
          href="#top"
          className="group flex items-center"
          aria-label="Almaty Tech Cup XII — home"
        >
          <Image
            src="/logos/event-logo.png"
            alt="Almaty Tech Cup XII — Age of AI"
            width={150}
            height={127}
            priority
            className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop nav */}
        <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
          {NAV_IDS.map((id) => (
            <a
              key={id}
              href={NAV_TARGET[id]}
              className="rounded-full px-3 py-2 text-sm font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              {t.nav[id]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <LanguageSwitcher className="hidden sm:inline-flex" />
          <CTAButton
            href="#competitions"
            size="md"
            className="hidden sm:inline-flex"
            icon={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
          >
            {t.cta.register}
          </CTAButton>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-xl glass text-white xl:hidden"
          >
            {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
      >
        <div
          className={`fixed inset-0 top-[72px] z-40 bg-violet-950/95 backdrop-blur-xl transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <nav
            aria-label="Mobile"
            className="container-site flex flex-col gap-1 py-6"
          >
            {NAV_IDS.map((id) => (
              <a
                key={id}
                href={NAV_TARGET[id]}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-display font-semibold uppercase tracking-wide text-white/85 transition-colors hover:bg-white/5"
              >
                {t.nav[id]}
                <ArrowRight className="h-5 w-5 text-neon" />
              </a>
            ))}
            <div className="mt-4 flex items-center justify-between gap-4">
              <LanguageSwitcher />
              <CTAButton
                href="#competitions"
                size="lg"
                className="flex-1"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {t.cta.register}
              </CTAButton>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
