import type { ReservationRequest } from "./types";

type Labels = {
  greeting: string; name: string; phone: string; email: string; date: string; time: string;
  guests: string; occasion: string; requests: string; closing: string;
};

export function formatDate(iso: string, locale: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

export function buildReservationMessage(r: ReservationRequest, l: Labels, locale: string) {
  const lines = [
    l.greeting,
    "",
    `• ${l.name} : ${r.name.trim()}`,
    `• ${l.phone} : ${r.phone.trim()}`,
    r.email ? `• ${l.email} : ${r.email.trim()}` : null,
    `• ${l.date} : ${formatDate(r.date, locale)}`,
    `• ${l.time} : ${r.time}`,
    `• ${l.guests} : ${r.guests}`,
    r.occasion ? `• ${l.occasion} : ${r.occasion}` : null,
    r.requests?.trim() ? `• ${l.requests} : ${r.requests.trim()}` : null,
    "",
    l.closing,
  ];
  return lines.filter((x) => x !== null).join("\n");
}
