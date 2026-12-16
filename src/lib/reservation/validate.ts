import type { ReservationErrors, ReservationRequest } from "./types";

type Msgs = { name: string; phone: string; email: string; date: string; time: string; guests: string };

export function todayISO(d = new Date()) {
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function validateReservation(r: ReservationRequest, m: Msgs, maxGuests: number): ReservationErrors {
  const e: ReservationErrors = {};
  if (r.name.trim().length < 2) e.name = m.name;
  if (r.phone.replace(/[^\d]/g, "").length < 8) e.phone = m.phone;
  if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) e.email = m.email;
  if (!r.date || r.date < todayISO()) e.date = m.date;
  if (!r.time) e.time = m.time;
  if (!Number.isInteger(r.guests) || r.guests < 1 || r.guests > maxGuests) e.guests = m.guests;
  return e;
}
