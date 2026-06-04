"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { stats } from "@/data/competitions";
import { Backdrop } from "./ui/Backdrop";

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target, duration]);
  return value;
}

function StatCard({
  value,
  suffix,
  label,
  run,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  run: boolean;
  index: number;
}) {
  const count = useCountUp(value, run);
  return (
    <div
      className="group relative overflow-hidden rounded-2.5xl glass p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40 sm:p-8"
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <div
        aria-hidden
        className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-neon/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="font-display text-5xl font-bold leading-none text-gradient-neon sm:text-6xl">
        {count.toLocaleString("en-US")}
        <span className="text-neon">{suffix}</span>
      </div>
      <div className="mt-3 text-sm font-medium uppercase tracking-wider text-white/65">
        {label}
      </div>
    </div>
  );
}

export function StatsSection() {
  const { t } = useLanguage();
  const ref = useRef<HTMLDivElement | null>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative section" aria-label={t.stats.title}>
      <Backdrop variant="mixed" />
      <div ref={ref} className="container-site">
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard
              key={s.id}
              value={s.value}
              suffix={s.suffix}
              label={t.stats.items[s.labelKey]}
              run={run}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
