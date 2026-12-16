export type ReservationRequest = {
  name: string;
  phone: string;
  email?: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  guests: number;
  occasion?: string;
  requests?: string;
};

export type ReservationErrors = Partial<Record<keyof ReservationRequest, string>>;

/**
 * A ReservationChannel delivers a request to the restaurant.
 * v1 ships the WhatsApp channel (pre-filled message, confirmed manually by staff).
 * To plug a database + admin dashboard later, implement a channel that POSTs
 * to an API route (e.g. /api/reservations) and register it in ./channels.ts.
 */
export interface ReservationChannel {
  id: string;
  buildUrl?: (req: ReservationRequest, message: string) => string;
  submit?: (req: ReservationRequest) => Promise<{ ok: boolean; reference?: string }>;
}
