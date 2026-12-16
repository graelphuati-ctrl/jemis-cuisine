import { restaurant } from "@/config/restaurant";

/** Builds a wa.me link with a pre-filled, URL-encoded message. */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${restaurant.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
