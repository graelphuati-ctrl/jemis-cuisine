"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";

const images = [
  { src: "/images/blossom-lounge.webp", cls: "aspect-[4/3]" },
  { src: "/images/hero-flame.webp", cls: "aspect-[3/4]" },
  { src: "/images/mixologist.webp", cls: "aspect-[3/4]" },
  { src: "/images/neon-table.webp", cls: "aspect-square" },
  { src: "/images/birthday-dessert.webp", cls: "aspect-[3/4]" },
];

export function Experience() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bandY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-12%", "12%"]);
  const [first, ...rest] = t.experience.items;

  return (
    <section id="experience" className="relative bg-coal pb-28 md:pb-40">
      {/* Cinematic band */}
      <div ref={ref} className="relative h-[85svh] min-h-[520px] overflow-hidden">
        <motion.div className="absolute inset-[-12%_0]" style={{ y: bandY }}>
          <Image src={asset(images[0].src)} alt={first.t} fill sizes="100vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-coal via-ink/40 to-coal" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 md:px-10 md:pb-24">
          <Reveal><p className="eyebrow mb-6">{t.experience.eyebrow}</p></Reveal>
          <RevealTitle lines={t.experience.title} className="display text-[clamp(3rem,9vw,8rem)] text-ivory [&>span:last-child]:italic [&>span:last-child]:text-gold" />
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-md border-l border-gold/60 pl-5">
              <p className="font-display text-2xl text-ivory">{first.t}</p>
              <p className="mt-2 text-ivory/70">{first.d}</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Editorial staggered grid */}
      <div className="mx-auto mt-24 grid max-w-[1440px] gap-x-8 gap-y-16 px-5 sm:grid-cols-2 md:px-10 lg:grid-cols-4">
        {rest.map((it, i) => (
          <Reveal key={it.t} delay={i * 0.08} className={i % 2 === 1 ? "lg:mt-24" : ""}>
            <article className="group">
              <div className={`relative overflow-hidden ${images[i + 1].cls}`} data-cursor="view" data-cursor-label="Jemi's">
                <Image src={asset(images[i + 1].src)} alt={it.t} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-105" />
              </div>
              <p className="mt-6 text-[0.62rem] uppercase tracking-[0.3em] text-gold">0{i + 2}</p>
              <h3 className="mt-2 font-display text-3xl text-ivory">{it.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-stone">{it.d}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
