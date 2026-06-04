import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./i18n/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette derived from the AlmatyTechCupXII design deck
        ink: "#07040f", // near-black base
        violet: {
          950: "#0d0620",
          900: "#160a33",
          800: "#22104d",
          700: "#3a1a78",
          600: "#6f2dbd", // primary purple
          500: "#8a3fe0",
          400: "#a86bf0",
        },
        neon: {
          DEFAULT: "#7cff8a", // accent neon green
          soft: "#a6ffb0",
          dim: "#4fd66a",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "1280px",
      },
      borderRadius: {
        "2.5xl": "1.25rem",
      },
      boxShadow: {
        glass: "0 8px 40px -12px rgba(0,0,0,0.6)",
        neon: "0 0 0 1px rgba(124,255,138,0.5), 0 0 28px -6px rgba(124,255,138,0.55)",
        "violet-glow": "0 24px 80px -24px rgba(111,45,189,0.7)",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, transparent, rgba(7,4,15,0.9))",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        // Two copies sit side by side; shifting left by 50% loops seamlessly.
        "marquee-rtl": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22,1,0.36,1) forwards",
        "fade-in": "fade-in 0.8s ease forwards",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulse-ring 2.4s ease-out infinite",
        // Scrolls content left → right.
        "marquee-rtl": "marquee-rtl 36s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
