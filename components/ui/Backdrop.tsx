/**
 * Decorative full-section backdrop: subtle technical grid + soft violet/neon
 * glow blobs. Purely presentational, hidden from assistive tech.
 */
export function Backdrop({
  variant = "violet",
}: {
  variant?: "violet" | "neon" | "mixed";
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-grid mask-fade opacity-60" />
      {(variant === "violet" || variant === "mixed") && (
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-violet-600/25 blur-[120px]" />
      )}
      {(variant === "neon" || variant === "mixed") && (
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-neon/10 blur-[120px]" />
      )}
      {variant === "violet" && (
        <div className="absolute right-1/4 -top-10 h-72 w-72 rounded-full bg-violet-500/20 blur-[110px]" />
      )}
    </div>
  );
}
