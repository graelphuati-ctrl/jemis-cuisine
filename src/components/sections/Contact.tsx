"use client";
import { MapPin, Navigation, Phone, Mail, Clock } from "lucide-react";
import { restaurant } from "@/config/restaurant";
import { useI18n } from "@/i18n/context";
import { whatsappLink } from "@/lib/whatsapp";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";

export function Contact() {
  const { t, locale } = useI18n();
  const c = t.contact;
  const rows = [
    { icon: <MapPin size={18} strokeWidth={1.4} />, k: c.address, v: restaurant.address.full, href: restaurant.links.maps, ext: true },
    { icon: <Phone size={18} strokeWidth={1.4} />, k: c.phone, v: restaurant.contact.phoneDisplay, href: restaurant.links.tel },
    { icon: <WhatsAppIcon className="h-[18px] w-[18px]" />, k: c.whatsapp, v: restaurant.contact.whatsappDisplay, href: whatsappLink(t.whatsapp.message), ext: true },
    { icon: <Mail size={18} strokeWidth={1.4} />, k: c.email, v: restaurant.contact.email, href: restaurant.links.mail },
    { icon: <InstagramIcon className="h-[18px] w-[18px]" />, k: c.instagram, v: restaurant.social.instagramHandle, href: restaurant.social.instagram, ext: true },
  ];

  return (
    <section id="contact" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <Reveal><p className="eyebrow mb-6">{c.eyebrow}</p></Reveal>
        <RevealTitle lines={c.title.split(/(?<=way) /)} className="display text-[clamp(2.8rem,7vw,6.5rem)] text-ivory [&>span:last-child]:italic [&>span:last-child]:text-gold" />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {rows.map((r) => (
                <li key={r.k}>
                  <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="group flex items-start gap-5 py-5">
                    <span className="mt-0.5 text-gold">{r.icon}</span>
                    <span className="flex-1">
                      <span className="block text-[0.6rem] uppercase tracking-[0.3em] text-stone">{r.k}</span>
                      <span className="mt-1 block text-ivory transition-colors group-hover:text-gold-soft">{r.v}</span>
                    </span>
                    <span className="text-stone transition-transform duration-500 group-hover:translate-x-1 group-hover:text-gold">→</span>
                  </a>
                </li>
              ))}
              <li className="flex items-start gap-5 py-5">
                <span className="mt-0.5 text-gold"><Clock size={18} strokeWidth={1.4} /></span>
                <span>
                  <span className="block text-[0.6rem] uppercase tracking-[0.3em] text-stone">{c.hours}</span>
                  {restaurant.openingHours ? (
                    <span className="mt-1 block space-y-1 text-ivory">
                      {restaurant.openingHours.map((h) => <span key={h.hours + h.days.fr} className="flex justify-between gap-6"><span>{h.days[locale]}</span><span>{h.hours}</span></span>)}
                    </span>
                  ) : (
                    <span className="mt-1 block text-ivory/80">{c.hoursPending}</span>
                  )}
                </span>
              </li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Magnetic><a href={restaurant.links.directions} target="_blank" rel="noopener noreferrer" className="btn-gold"><Navigation size={15} /> {c.directions}</a></Magnetic>
              <Magnetic><a href={restaurant.links.tel} className="btn-ghost"><Phone size={15} /> {c.call}</a></Magnetic>
              <Magnetic><a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" className="btn-ghost"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a></Magnetic>
            </div>
          </div>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="relative h-[420px] overflow-hidden border border-gold/20 md:h-[560px]">
              <iframe
                title={c.mapTitle} src={restaurant.links.mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale invert-[.92] hue-rotate-180 contrast-[.9]"
              />
              <span aria-hidden className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/20" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
