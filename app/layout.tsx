import type { Metadata, Viewport } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";

// Condensed, bold display face for the cinematic uppercase headings.
const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

// Clean grotesque for body copy (full Cyrillic for KK/RU).
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://www.almatytechcup.kz";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Almaty Tech Cup XII — Age of AI",
    template: "%s | Almaty Tech Cup XII",
  },
  description:
    "Almaty Tech Cup XII «Age of AI» — June 30 – July 1, Almaty Arena. 3000+ participants, 14 disciplines, 5 countries. Central Asia's leading STEM, robotics and AI championship.",
  keywords: [
    "Almaty Tech Cup",
    "Age of AI",
    "STEM Kazakhstan",
    "robotics championship",
    "FIRST Robotics",
    "drone league",
    "Almaty Arena",
    "AI competition",
  ],
  authors: [{ name: "Almaty Tech Cup" }],
  alternates: {
    canonical: "/",
    languages: {
      kk: "/?lang=kk",
      ru: "/?lang=ru",
      en: "/?lang=en",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Almaty Tech Cup XII",
    title: "Almaty Tech Cup XII — Age of AI",
    description:
      "Central Asia's leading technology championship. 30 June – 1 July · Almaty Arena. 3000+ participants · 14 disciplines · 5 countries.",
    url: SITE_URL,
    locale: "kk_KZ",
    alternateLocale: ["ru_RU", "en_US"],
    images: [
      {
        url: "/photos/hero-celebration.jpg",
        width: 1200,
        height: 630,
        alt: "Almaty Tech Cup XII — Age of AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Almaty Tech Cup XII — Age of AI",
    description:
      "Central Asia's leading STEM, robotics and AI championship. 30 June – 1 July · Almaty Arena.",
    images: ["/photos/hero-celebration.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0620",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // `lang` defaults to Kazakh and is updated client-side by LanguageProvider.
  return (
    <html lang="kk" className={`${oswald.variable} ${inter.variable}`}>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
