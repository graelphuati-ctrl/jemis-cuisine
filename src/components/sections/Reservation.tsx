"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, Minus, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { restaurant } from "@/config/restaurant";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { WhatsAppIcon } from "@/components/ui/Icons";
import type { ReservationErrors, ReservationRequest } from "@/lib/reservation/types";
import { todayISO, validateReservation } from "@/lib/reservation/validate";
import { buildReservationMessage, formatDate } from "@/lib/reservation/message";
import { emailChannel, whatsappChannel } from "@/lib/reservation/channels";

const EASE = [0.22, 1, 0.36, 1] as const;
const empty: ReservationRequest = { name: "", phone: "", email: "", date: "", time: "", guests: 2, occasion: "", requests: "" };

function Err({ msg, k }: { msg?: string; k: string }) {
  return msg ? <p id={`err-${k}`} className="mt-2 text-xs text-[#e3a08a]">{msg}</p> : null;
}
function Label({ k, children }: { k: string; children: React.ReactNode }) {
  return <label htmlFor={`res-${k}`} className="text-[0.62rem] uppercase tracking-[0.3em] text-gold">{children}</label>;
}

export function Reservation() {
  const { t, locale } = useI18n();
  const r = t.reservation;
  const [form, setForm] = useState<ReservationRequest>(empty);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [ready, setReady] = useState(false);
  const [minDate, setMinDate] = useState<string>();
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMinDate(todayISO()), []);

  // A dish's "Book with this dish" button pre-fills the special requests
  useEffect(() => {
    const h = (e: Event) => {
      const dish = (e as CustomEvent<string>).detail;
      setReady(false);
      setForm((f) => ({ ...f, requests: f.requests?.includes(dish) ? f.requests : `${f.requests ? f.requests + "\n" : ""}${locale === "fr" ? "Plat souhaité" : "Dish of interest"} : ${dish}` }));
    };
    window.addEventListener("jemis:prefill-request", h);
    return () => window.removeEventListener("jemis:prefill-request", h);
  }, [locale]);

  const set = <K extends keyof ReservationRequest>(k: K, v: ReservationRequest[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateReservation(form, r.errors, restaurant.reservation.maxGuests);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`res-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setReady(true);
  };

  const occasion = form.occasion && form.occasion !== r.occasions[0] ? form.occasion : undefined;
  const message = buildReservationMessage({ ...form, occasion }, r.message, locale);
  const field = (k: keyof ReservationRequest) => ({ id: `res-${k}`, "aria-invalid": !!errors[k] || undefined, "aria-describedby": errors[k] ? `err-${k}` : undefined });
  return (
    <section id="reservation" className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="absolute inset-0 opacity-25">
        <Image src={asset("/images/dining-arches.webp")} alt="" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/90 to-ink" />

      <div className="relative mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal><p className="eyebrow mb-6">{r.eyebrow}</p></Reveal>
          <RevealTitle lines={r.title.split(" ").reduce<string[]>((acc, w, i) => (i % 2 === 0 ? [...acc, w] : [...acc.slice(0, -1), acc[acc.length - 1] + " " + w]), [])}
            className="display text-[clamp(3rem,7vw,6.2rem)] text-ivory [&>span:last-child]:italic [&>span:last-child]:text-gold" />
          <Reveal delay={0.1}><p className="mt-8 max-w-md leading-relaxed text-stone">{r.intro}</p></Reveal>
          <Reveal delay={0.15}>
            <p className="mt-10 text-sm text-stone">
              {r.or}{" "}
              <a href={restaurant.links.tel} className="link-underline text-ivory">{restaurant.contact.phoneDisplay}</a>
            </p>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <div className="relative border border-gold/20 bg-coal/80 p-6 backdrop-blur-xl md:p-12">
            <AnimatePresence mode="wait">
              {!ready ? (
                <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}
                  className="grid gap-x-8 gap-y-8 md:grid-cols-2">
                  <div className="md:col-span-2">
                    <Label k="name">{r.fields.name}</Label>
                    <input {...field("name")} className="field" autoComplete="name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder={r.placeholders.name} required />
                    <Err k="name" msg={errors.name} />
                  </div>
                  <div>
                    <Label k="phone">{r.fields.phone}</Label>
                    <input {...field("phone")} className="field" type="tel" autoComplete="tel" inputMode="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder={r.placeholders.phone} required />
                    <Err k="phone" msg={errors.phone} />
                  </div>
                  <div>
                    <Label k="email">{r.fields.email}</Label>
                    <input {...field("email")} className="field" type="email" autoComplete="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder={r.placeholders.email} />
                    <Err k="email" msg={errors.email} />
                  </div>
                  <div>
                    <Label k="date">{r.fields.date}</Label>
                    <input {...field("date")} className="field [color-scheme:dark]" type="date" min={minDate} value={form.date} onChange={(e) => set("date", e.target.value)} required />
                    <Err k="date" msg={errors.date} />
                  </div>
                  <div>
                    <Label k="time">{r.fields.time}</Label>
                    <select {...field("time")} className="field" value={form.time} onChange={(e) => set("time", e.target.value)} required>
                      <option value="">{r.selectTime}</option>
                      {restaurant.reservation.timeSlots.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <Err k="time" msg={errors.time} />
                  </div>
                  <div>
                    <Label k="guests">{r.fields.guests}</Label>
                    <div className="mt-2 flex items-center justify-between border-b border-ivory/20 py-1.5">
                      <button type="button" onClick={() => set("guests", Math.max(1, form.guests - 1))} className="flex h-10 w-10 items-center justify-center text-gold hover:bg-gold/10" aria-label="-1"><Minus size={16} /></button>
                      <output id="res-guests" aria-live="polite" className="font-display text-2xl">{r.guest(form.guests)}</output>
                      <button type="button" onClick={() => set("guests", Math.min(restaurant.reservation.maxGuests, form.guests + 1))} className="flex h-10 w-10 items-center justify-center text-gold hover:bg-gold/10" aria-label="+1"><Plus size={16} /></button>
                    </div>
                    <Err k="guests" msg={errors.guests} />
                  </div>
                  <div>
                    <Label k="occasion">{r.fields.occasion}</Label>
                    <select {...field("occasion")} className="field" value={form.occasion} onChange={(e) => set("occasion", e.target.value)}>
                      {r.occasions.map((o, i) => <option key={o} value={i === 0 ? "" : o}>{o}</option>)}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <Label k="requests">{r.fields.requests}</Label>
                    <textarea {...field("requests")} rows={3} className="field resize-none" value={form.requests} onChange={(e) => set("requests", e.target.value)} placeholder={r.placeholders.requests} maxLength={600} />
                  </div>
                  <div className="md:col-span-2">
                    <Magnetic><button type="submit" className="btn-gold">{r.submit}</button></Magnetic>
                  </div>
                </motion.form>
              ) : (
                <motion.div key="ready" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }} role="status">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-gold text-gold"><Check size={20} /></span>
                    <h3 className="display text-4xl text-ivory">{r.readyTitle}</h3>
                  </div>
                  <p className="mt-5 max-w-lg text-stone">{r.readyText}</p>
                  <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-ivory/10 py-6 text-sm md:grid-cols-3">
                    {[
                      [r.message.name, form.name], [r.message.phone, form.phone], [r.message.date, formatDate(form.date, locale)],
                      [r.message.time, form.time], [r.message.guests, String(form.guests)], ...(occasion ? [[r.message.occasion, occasion]] : []),
                    ].map(([k, v]) => (
                      <div key={k}><dt className="text-[0.6rem] uppercase tracking-[0.3em] text-gold">{k}</dt><dd className="mt-1 text-ivory">{v}</dd></div>
                    ))}
                  </dl>
                  <div className="mt-8 flex flex-wrap gap-4">
                    <a href={whatsappChannel.buildUrl!(form, message)} target="_blank" rel="noopener noreferrer" className="btn-gold"><WhatsAppIcon className="h-4 w-4" /> {r.sendWhatsapp}</a>
                    <a href={emailChannel.buildUrl!(form, message)} className="btn-ghost"><Mail size={16} /> {r.sendEmail}</a>
                    <button onClick={() => setReady(false)} className="link-underline px-2 text-[0.68rem] uppercase tracking-[0.28em] text-stone">{r.edit}</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
