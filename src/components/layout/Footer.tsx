"use client";
import { useEffect, useState } from "react";
import { restaurant } from "@/config/restaurant";
import { useI18n } from "@/i18n/context";
import { Monogram } from "@/components/ui/Monogram";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { whatsappLink } from "@/lib/whatsapp";

export function Footer() {
  const { t } = useI18n();
  const [year, setYear] = useState<number>();
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setYear(new Date().getFullYear()), []);
  const links = [["story", t.nav.story], ["menu", t.nav.menu], ["gallery", t.nav.gallery], ["experience", t.nav.experience], ["reservation", t.nav.reserve], ["contact", t.nav.contact]];
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink pt-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col items-center text-center">
          <Monogram className="h-16 w-auto text-gold" />
          <p className="mt-6 font-display text-5xl tracking-[0.3em] text-ivory md:text-7xl">JEMI&apos;S</p>
          <p className="mt-2 text-[0.6rem] tracking-[0.7em] text-gold">CUISINE</p>
          <p className="mt-8 font-display text-2xl italic text-stone">{t.footer.tagline}</p>
        </div>
        <nav aria-label="Footer" className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {links.map(([id, l]) => <a key={id} href={`#${id}`} className="link-underline text-[0.65rem] uppercase tracking-[0.28em] text-ivory/70 hover:text-ivory">{l}</a>)}
        </nav>
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-ivory/10 py-8 text-xs text-stone md:flex-row">
          <p>© {year} {restaurant.legalName}. {t.footer.rights}</p>
          <p className="text-center">{restaurant.address.full}</p>
          <div className="flex items-center gap-5">
            <a href={restaurant.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-gold"><InstagramIcon className="h-5 w-5" /></a>
            <a href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-gold"><WhatsAppIcon className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
