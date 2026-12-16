"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle, GoldRule } from "@/components/ui/Reveal";

export function Story() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["8%", "-8%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["25%", "-20%"]);

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-ink py-28 md:py-40">
      <span aria-hidden className="pointer-events-none absolute -right-20 top-10 select-none font-display text-[22rem] leading-none text-ivory/[0.025]">味</span>
      <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-16">
          <Reveal><p className="eyebrow mb-6">{t.story.eyebrow}</p></Reveal>
          <RevealTitle lines={t.story.title} className="display text-[clamp(2.6rem,5.5vw,5rem)] text-ivory" />
          <GoldRule className="my-10 w-32" />
          <Reveal><p className="font-display text-2xl leading-snug text-ivory/90 md:text-[1.7rem]">{t.story.lead}</p></Reveal>
          <Reveal delay={0.1}><p className="mt-6 leading-relaxed text-stone">{t.story.p1}</p></Reveal>
          <Reveal delay={0.15}><p className="mt-4 leading-relaxed text-stone">{t.story.p2}</p></Reveal>
          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
            {t.story.pillars.map((p, i) => (
              <Reveal key={p.k} delay={0.1 * i}>
                <dt className="text-[0.62rem] uppercase tracking-[0.3em] text-gold">{p.k}</dt>
                <dd className="mt-2 text-sm leading-snug text-ivory/80">{p.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>

        <div className="relative lg:col-span-7">
          <motion.div style={{ y: y1 }} className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden" data-cursor="view" data-cursor-label="Jemi's">
            <motion.div className="h-full w-full" initial={reduce ? false : { clipPath: "inset(0 0 100% 0)", scale: 1.2 }} whileInView={{ clipPath: "inset(0 0 0% 0)", scale: 1 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
              <Image src={asset("/images/teppanyaki-chef.webp")} alt={t.story.imgAlt1} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-cover object-[70%_40%]" />
            </motion.div>
          </motion.div>
          <motion.div style={{ y: y2 }} className="absolute -bottom-10 left-0 aspect-[4/3] w-[52%] overflow-hidden border-[10px] border-ink shadow-2xl md:-bottom-16">
            <Image src={asset("/images/bar.webp")} alt={t.story.imgAlt2} fill sizes="(min-width:1024px) 30vw, 50vw" className="object-cover" />
          </motion.div>
          <p aria-hidden className="absolute right-0 top-1/2 hidden translate-x-full -rotate-90 text-[0.6rem] uppercase tracking-[0.5em] text-stone xl:block">Asian Fusion Cuisine</p>
        </div>
      </div>
    </section>
  );
}
