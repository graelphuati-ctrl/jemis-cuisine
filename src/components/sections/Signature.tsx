"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { menuItems, menuCategories, signatureIds } from "@/data/menu";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { useOpenDish } from "@/components/menu/DishModal";

function SignatureRow({ id, index }: { id: string; index: number }) {
  const { t, locale } = useI18n();
  const open = useOpenDish();
  const item = menuItems.find((m) => m.id === id)!;
  const cat = menuCategories.find((c) => c.id === item.category);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const flip = index % 2 === 1;

  return (
    <div ref={ref} className={`grid items-center gap-10 md:grid-cols-12 md:gap-6 ${index > 0 ? "mt-24 md:mt-36" : ""}`}>
      <button
        onClick={() => open(item.id)} data-cursor="view" data-cursor-label={t.signature.view.split(" ")[0]}
        className={`group relative block aspect-[4/5] overflow-hidden text-left md:col-span-6 ${flip ? "md:order-2 md:col-start-7" : ""}`}
        aria-label={`${t.signature.view} — ${item.name}`}
      >
        <motion.div className="absolute inset-[-10%]" style={{ y: imgY }}>
          <Image src={asset(item.image!)} alt={item.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.6s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-70 transition-opacity duration-700 group-hover:opacity-40" />
        <span className="absolute left-6 top-6 font-display text-6xl text-ivory/90">0{index + 1}</span>
      </button>
      <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1" : "md:col-start-8"}`}>
        <Reveal><p className="eyebrow">{cat?.title[locale]}</p></Reveal>
        <Reveal delay={0.05}><h3 className="display mt-5 text-[clamp(2.4rem,4.5vw,4.2rem)] text-ivory">{item.name}</h3></Reveal>
        {item.description && <Reveal delay={0.1}><p className="mt-6 max-w-md leading-relaxed text-stone">{item.description[locale]}</p></Reveal>}
        <Reveal delay={0.15}>
          <div className="mt-8 flex items-center gap-6">
            <span className="font-display text-4xl text-gold">{item.price ?? item.variants?.[0]?.price}</span>
            <span className="h-px flex-1 bg-ivory/10" />
            <button onClick={() => open(item.id)} className="link-underline text-[0.68rem] uppercase tracking-[0.28em] text-ivory">{t.signature.view}</button>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

export function Signature() {
  const { t } = useI18n();
  return (
    <section id="signatures" className="relative bg-coal py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-20 flex flex-col justify-between gap-6 md:mb-28 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">{t.signature.eyebrow}</p></Reveal>
            <RevealTitle lines={t.signature.title} className="display text-[clamp(2.8rem,7vw,6.5rem)] text-ivory [&>span:last-child]:italic [&>span:last-child]:text-gold" />
          </div>
          <Reveal><p className="max-w-xs text-stone">{t.signature.intro}</p></Reveal>
        </div>
        {signatureIds.map((id, i) => <SignatureRow key={id} id={id} index={i} />)}
      </div>
    </section>
  );
}
