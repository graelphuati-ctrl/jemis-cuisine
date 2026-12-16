"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { Magnetic } from "@/components/ui/Magnetic";
import { useI18n } from "@/i18n/context";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { restaurant } from "@/config/restaurant";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const links = [
    { id: "home", label: t.nav.home },
    { id: "story", label: t.nav.story },
    { id: "menu", label: t.nav.menu },
    { id: "gallery", label: t.nav.gallery },
    { id: "experience", label: t.nav.experience },
    { id: "contact", label: t.nav.contact },
  ];

  // Scroll-spy for the active link
  useEffect(() => {
    const ids = ["home", "story", "menu", "gallery", "experience", "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background,backdrop-filter,border-color,padding] duration-500 ${
          scrolled ? "border-b border-gold/10 bg-ink/75 py-3 backdrop-blur-xl" : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-5 md:px-10" aria-label="Navigation principale">
          <a href="#home" aria-label={`${restaurant.legalName} — ${t.nav.home}`} className="relative z-10">
            <Logo />
          </a>
          <ul className="hidden items-center gap-8 xl:flex">
            {links.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} aria-current={active === l.id ? "true" : undefined}
                  className={`link-underline text-[0.68rem] uppercase tracking-[0.28em] transition-colors ${active === l.id ? "text-gold" : "text-ivory/80 hover:text-ivory"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <LanguageSwitcher className="hidden sm:flex" />
            <span className="hidden md:inline-flex">
              <Magnetic><a href="#reservation" className="btn-gold !py-3 !px-5">{t.nav.reserve}</a></Magnetic>
            </span>
            <button onClick={() => setOpen(true)} className="flex h-11 w-11 items-center justify-center border border-gold/30 text-ivory xl:hidden" aria-label={t.nav.open} aria-expanded={open} aria-controls="mobile-menu">
              <Menu size={20} strokeWidth={1.4} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu"
            className="fixed inset-0 z-[70] flex flex-col bg-ink"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="flex items-center justify-between px-5 py-6">
              <Logo />
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center border border-gold/30" aria-label={t.nav.close} autoFocus>
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>
            <ul className="flex flex-1 flex-col justify-center gap-2 px-8">
              {links.map((l, i) => (
                <motion.li key={l.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: EASE }}>
                  <a href={`#${l.id}`} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-2">
                    <span className="text-[0.65rem] tracking-[0.3em] text-gold">0{i + 1}</span>
                    <span className="font-display text-[2.6rem] leading-none text-ivory transition-colors group-hover:text-gold">{l.label}</span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.div className="space-y-6 px-8 pb-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              <a href="#reservation" onClick={() => setOpen(false)} className="btn-gold w-full justify-center">{t.nav.reserve}</a>
              <div className="flex items-center justify-between text-sm text-stone">
                <a href={restaurant.links.tel} className="hover:text-gold">{restaurant.contact.phoneDisplay}</a>
                <LanguageSwitcher />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
