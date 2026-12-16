"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { gallery, type GalleryCategory } from "@/data/gallery";
import { useI18n } from "@/i18n/context";
import { restaurant } from "@/config/restaurant";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/Icons";

const EASE = [0.22, 1, 0.36, 1] as const;
type Filter = "all" | GalleryCategory;

export function Gallery() {
  const { t, locale } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [index, setIndex] = useState<number | null>(null);
  const items = useMemo(() => (filter === "all" ? gallery : gallery.filter((g) => g.category === filter)), [filter]);

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index === null) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [index, close, step]);

  const filters: Filter[] = ["all", "dishes", "sushi", "drinks", "venue"];
  const current = index !== null ? items[index] : null;

  return (
    <section id="gallery" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">{t.gallery.eyebrow}</p></Reveal>
            <RevealTitle lines={[t.gallery.title]} className="display text-[clamp(3rem,8vw,7rem)] text-ivory" />
          </div>
          <div role="group" aria-label={t.gallery.eyebrow} className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={`shrink-0 border px-4 py-2.5 text-[0.62rem] uppercase tracking-[0.24em] transition-colors ${filter === f ? "border-gold bg-gold text-ink" : "border-ivory/15 text-stone hover:border-gold/60 hover:text-ivory"}`}>
                {t.gallery.filters[f]}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="columns-2 gap-3 md:columns-3 md:gap-5 xl:columns-4">
          <AnimatePresence mode="popLayout">
            {items.map((img, i) => (
              <motion.li key={img.src} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.6, ease: EASE }}
                className="mb-3 break-inside-avoid md:mb-5">
                <button onClick={() => setIndex(i)} data-cursor="view" data-cursor-label={locale === "fr" ? "Voir" : "View"} aria-label={`${t.gallery.open} : ${img.alt[locale]}`}
                  className="group relative block w-full overflow-hidden bg-coal">
                  <Image src={asset(img.src)} alt={img.alt[locale]} width={img.w} height={img.h} sizes="(min-width:1280px) 25vw, (min-width:768px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]" />
                  <span className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/30" />
                  <span className="absolute bottom-0 left-0 right-0 translate-y-full p-4 text-left text-xs text-ivory transition-transform duration-700 group-hover:translate-y-0">{img.alt[locale]}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <Reveal className="mt-14 text-center">
          <a href={restaurant.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <InstagramIcon className="h-4 w-4" /> {t.gallery.instagram}
          </a>
        </Reveal>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div role="dialog" aria-modal="true" aria-label={current.alt[locale]} className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="absolute inset-0" aria-label={t.gallery.close} onClick={close} />
            <AnimatePresence mode="wait">
              <motion.figure key={current.src} className="relative z-10 flex max-h-[86svh] max-w-[92vw] flex-col items-center"
                initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.45, ease: EASE }}
                drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => { if (info.offset.x < -60) step(1); else if (info.offset.x > 60) step(-1); }}>
                <Image src={asset(current.src)} alt={current.alt[locale]} width={current.w} height={current.h} sizes="92vw" className="max-h-[78svh] w-auto object-contain" priority />
                <figcaption className="mt-4 text-center text-sm text-stone">{current.alt[locale]} <span className="ml-3 text-gold">{(index ?? 0) + 1} / {items.length}</span></figcaption>
              </motion.figure>
            </AnimatePresence>
            <button onClick={close} autoFocus aria-label={t.gallery.close} className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center border border-gold/30 text-ivory hover:text-gold"><X size={20} strokeWidth={1.4} /></button>
            <button onClick={() => step(-1)} aria-label={t.gallery.prev} className="absolute left-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold md:left-8"><ChevronLeft size={30} strokeWidth={1} /></button>
            <button onClick={() => step(1)} aria-label={t.gallery.next} className="absolute right-2 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-ivory hover:text-gold md:right-8"><ChevronRight size={30} strokeWidth={1} /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
