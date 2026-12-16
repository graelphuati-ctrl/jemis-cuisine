"use client";
import { Star } from "lucide-react";
import { motion, useInView, useReducedMotion, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { restaurant } from "@/config/restaurant";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { TripadvisorIcon } from "@/components/ui/Icons";

/**
 * Reviews: shows the Tripadvisor rating from config.
 * Real guest testimonials can be added to `testimonials` below — never invent them.
 */
const testimonials: { quote: string; author: string; source: string }[] = [];

export function Reviews() {
  const { t, locale } = useI18n();
  const ta = restaurant.reviews.tripadvisor;
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(reduce ? ta.rating : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, ta.rating, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: setVal });
    return () => c.stop();
  }, [inView, reduce, ta.rating]);

  const fmt = (n: number) => n.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <section id="reviews" className="relative bg-coal py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal><p className="eyebrow mb-6">{t.reviews.eyebrow}</p></Reveal>
            <RevealTitle lines={t.reviews.title.split(/(?<=words) /)} className="display text-[clamp(2.8rem,6.5vw,6rem)] text-ivory [&>span:last-child]:italic [&>span:last-child]:text-gold" />
            <Reveal delay={0.1}><p className="mt-8 max-w-md font-display text-2xl leading-snug text-ivory/80">« {t.reviews.quote} »</p></Reveal>
          </div>

          <div ref={ref} className="relative mx-auto w-full max-w-md border border-gold/25 p-10 text-center md:p-14">
            <span aria-hidden className="absolute -left-px -top-px h-10 w-10 border-l border-t border-gold" />
            <span aria-hidden className="absolute -bottom-px -right-px h-10 w-10 border-b border-r border-gold" />
            <TripadvisorIcon className="mx-auto h-10 w-10 text-gold" />
            <p className="mt-6 text-[0.62rem] uppercase tracking-[0.3em] text-stone">{t.reviews.ratingLabel}</p>
            <p className="mt-4 font-display text-[6.5rem] leading-none text-ivory" aria-label={`${fmt(ta.rating)} / 5`}>
              {fmt(val)}<span className="text-3xl text-stone">/5</span>
            </p>
            <div className="mt-4 flex justify-center gap-1.5" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <motion.span key={i} initial={reduce ? false : { opacity: 0, scale: 0.5 }} animate={inView ? { opacity: 1, scale: 1 } : undefined} transition={{ delay: 0.3 + i * 0.1 }}>
                  <Star size={18} className="fill-gold text-gold" />
                </motion.span>
              ))}
            </div>
            <p className="mt-3 text-sm text-stone">{t.reviews.basedOn(ta.count)}</p>
            <a href={ta.url} target="_blank" rel="noopener noreferrer" className="btn-ghost mt-10 w-full justify-center">{t.reviews.cta}</a>
          </div>
        </div>

        {testimonials.length > 0 && (
          <ul className="mt-24 grid gap-6 md:grid-cols-3">
            {testimonials.map((q, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="border border-ivory/10 p-8">
                <p className="font-display text-xl text-ivory/90">« {q.quote} »</p>
                <p className="mt-6 text-xs uppercase tracking-[0.25em] text-gold">{q.author} · {q.source}</p>
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
