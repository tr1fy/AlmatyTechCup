import { Reveal } from "./Reveal";

/**
 * Consistent section header: small neon eyebrow, large display title,
 * optional supporting lead paragraph.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  titleClassName = "",
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  titleClassName?: string;
}) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "";
  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <Reveal>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-neon">
            <span className="h-px w-8 bg-neon/60" aria-hidden />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={80}>
        <h2
          className={`heading text-4xl sm:text-5xl lg:text-6xl ${titleClassName}`}
        >
          {title}
        </h2>
      </Reveal>
      {lead && (
        <Reveal delay={160}>
          <p className="text-base leading-relaxed text-white/65 sm:text-lg">
            {lead}
          </p>
        </Reveal>
      )}
    </div>
  );
}
