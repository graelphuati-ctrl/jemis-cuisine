/**
 * RESTAURANT CONFIGURATION — single source of truth.
 * Every contact detail, link and business fact displayed on the site comes
 * from this file. Update it here; never hard-code these values in components.
 */

const WHATSAPP_NUMBER = "243991622222"; // international format, no "+" nor spaces
const PHONE_NUMBER = "+243999909365";

export const restaurant = {
  name: "JEMI'S CUISINE",
  shortName: "Jemi's",
  legalName: "Jemi's Cuisine",
  cuisine: ["Asian Fusion", "Japanese", "Teppanyaki", "Sushi"],
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jemiscuisine.com",

  address: {
    street: "Galerie La Fontaine, 1er étage, Avenue des Batetela",
    district: "Gombe",
    city: "Kinshasa",
    country: "République démocratique du Congo",
    countryCode: "CD",
    full: "Galerie La Fontaine, 1er étage, Avenue des Batetela, Gombe, Kinshasa, RDC",
  },

  /**
   * GPS coordinates — leave null until verified on site.
   * When filled, they are added to the Schema.org data automatically.
   */
  geo: null as null | { latitude: number; longitude: number },

  contact: {
    phone: PHONE_NUMBER,
    phoneDisplay: "+243 999 909 365",
    whatsapp: WHATSAPP_NUMBER,
    whatsappDisplay: "+243 991 622 222",
    email: "jemiscuisine@gmail.com",
  },

  social: {
    instagram: "https://www.instagram.com/jemis_cuisine/",
    instagramHandle: "@jemis_cuisine",
  },

  /**
   * Opening hours — null until the restaurant confirms them.
   * Format when known: [{ days: { fr: "Lundi – Dimanche", en: "Monday – Sunday" }, hours: "12:00 – 23:00" }]
   * Schema.org openingHours is generated only when this is filled.
   */
  openingHours: null as null | { days: { fr: string; en: string }; hours: string }[],

  /** Reservation time slots offered in the booking form. */
  reservation: {
    timeSlots: ["12:00", "12:30", "13:00", "13:30", "14:00", "14:30", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00"],
    maxGuests: 20,
  },

  reviews: {
    tripadvisor: {
      rating: 4.9,
      count: 77,
      url: "https://www.tripadvisor.fr/Search?q=Jemi%27s%20Cuisine%20Kinshasa",
    },
  },

  links: {
    maps: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Jemi's Cuisine, Galerie La Fontaine, Avenue des Batetela, Gombe, Kinshasa"),
    directions: "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent("Galerie La Fontaine, Avenue des Batetela, Gombe, Kinshasa"),
    mapsEmbed: "https://www.google.com/maps?q=" + encodeURIComponent("Galerie La Fontaine, Avenue des Batetela, Gombe, Kinshasa") + "&output=embed",
    tel: `tel:${PHONE_NUMBER}`,
    mail: "mailto:jemiscuisine@gmail.com",
    whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  },
} as const;

export type Restaurant = typeof restaurant;
