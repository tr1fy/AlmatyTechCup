import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-display font-semibold uppercase tracking-wide transition-all duration-200 ease-out focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]";

const sizes: Record<Size, string> = {
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm sm:text-base",
};

const variants: Record<Variant, string> = {
  // Neon-green solid — the single primary action.
  primary:
    "bg-neon text-violet-950 shadow-neon hover:bg-neon-soft hover:shadow-[0_0_36px_-4px_rgba(124,255,138,0.8)]",
  // Glass outline.
  secondary:
    "glass-strong text-white hover:border-neon/50 hover:bg-white/[0.1]",
  // Minimal text-only.
  ghost:
    "text-white/80 hover:text-white hover:bg-white/5",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
}

type ButtonProps = CommonProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
  ariaLabel?: string;
};

type AnchorProps = CommonProps & {
  href: string;
  external?: boolean;
  ariaLabel?: string;
};

export function CTAButton(props: ButtonProps | AnchorProps) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    icon,
  } = props;
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if ("href" in props && props.href) {
    const external = props.external;
    return (
      <Link
        href={props.href}
        aria-label={props.ariaLabel}
        className={cls}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
        {icon}
      </Link>
    );
  }

  const { onClick, type = "button", ariaLabel } = props as ButtonProps;
  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={cls}
    >
      {children}
      {icon}
    </button>
  );
}
