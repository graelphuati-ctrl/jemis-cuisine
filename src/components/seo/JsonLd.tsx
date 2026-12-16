import { restaurant } from "@/config/restaurant";
import type { Locale } from "@/i18n/dictionaries";

/** Schema.org Restaurant data — only verified facts from config are emitted. */
export function JsonLd({ locale }: { locale: Locale }) {
  const base = restaurant.siteUrl;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${base}/#restaurant`,
    name: restaurant.legalName,
    url: locale === "fr" ? base : `${base}/en`,
    image: [`${base}/og-image.jpg`],
    logo: `${base}/icon.svg`,
    telephone: restaurant.contact.phone,
    email: restaurant.contact.email,
    servesCuisine: restaurant.cuisine,
    acceptsReservations: true,
    menu: `${base}${locale === "fr" ? "" : "/en"}#menu`,
    address: {
      "@type": "PostalAddress",
      streetAddress: restaurant.address.street,
      addressLocality: `${restaurant.address.district}, ${restaurant.address.city}`,
      addressRegion: restaurant.address.city,
      addressCountry: restaurant.address.countryCode,
    },
    sameAs: [restaurant.social.instagram],
    hasMap: restaurant.links.maps,
  };
  if (restaurant.geo) data.geo = { "@type": "GeoCoordinates", ...restaurant.geo };
  if (restaurant.openingHours) data.openingHours = restaurant.openingHours.map((h) => `${h.days.en} ${h.hours}`);
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
