import { restaurant } from "@/config/restaurant";
import { whatsappLink } from "@/lib/whatsapp";
import type { ReservationChannel } from "./types";

export const whatsappChannel: ReservationChannel = {
  id: "whatsapp",
  buildUrl: (_req, message) => whatsappLink(message),
};

export const emailChannel: ReservationChannel = {
  id: "email",
  buildUrl: (_req, message) =>
    `mailto:${restaurant.contact.email}?subject=${encodeURIComponent("Réservation / Reservation — Jemi's Cuisine")}&body=${encodeURIComponent(message)}`,
};
