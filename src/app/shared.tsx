import { asset } from "@/lib/asset";
import type { Metadata, Viewport } from "next";
import { restaurant } from "@/config/restaurant";
import { getDictionary, type Locale } from "@/i18n/dictionaries";
import { introBootScript } from "@/lib/intro";
import { cormorant, manrope } from "./fonts";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

export const viewport: Viewport = { themeColor: "#0B0B0B", colorScheme: "dark" };

export function buildMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const url = locale === "fr" ? "/" : "/en";
  return {
    metadataBase: new URL(restaurant.siteUrl),
    title: t.meta.title,
    description: t.meta.description,
    keywords: ["Restaurant à Kinshasa", "Restaurant gastronomique Kinshasa", "Asian Fusion Kinshasa", "Japanese Restaurant Kinshasa", "Sushi Kinshasa", "Teppanyaki Kinshasa", "Jemi's Cuisine", "Restaurant Gombe"],
    alternates: { canonical: url, languages: { fr: "/", en: "/en", "x-default": "/" } },
    openGraph: {
      type: "website", url, siteName: restaurant.legalName, title: t.meta.title, description: t.meta.description,
      locale: locale === "fr" ? "fr_FR" : "en_US", alternateLocale: locale === "fr" ? "en_US" : "fr_FR",
      images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: restaurant.legalName }],
    },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description, images: ["/og-image.jpg"] },
    robots: { index: true, follow: true },
    other: { "geo.region": "CD-KN", "geo.placename": "Kinshasa" },
  };
}

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={`${cormorant.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <noscript><style>{`#intro{display:none}`}</style></noscript>
        <link rel="preload" as="image" href={asset("/video/hero-poster.webp")} />
        <JsonLd locale={locale} />
      </head>
      <body className="grain">
        <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-gold focus:px-4 focus:py-2 focus:text-ink">
          {locale === "fr" ? "Aller au menu" : "Skip to menu"}
        </a>
        {children}
      </body>
    </html>
  );
}
