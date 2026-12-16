"use client";
import { asset } from "@/lib/asset";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n/context";
import { useIntroDone } from "@/lib/intro";
import { Magnetic } from "@/components/ui/Magnetic";
import { Monogram } from "@/components/ui/Monogram";

const EASE = [0.22, 1, 0.36, 1] as const;

function HeroVideo({ className, label }: { className: string; label?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduce) { v.pause(); return; }
    v.play().catch(() => {});
  }, [reduce]);
  return (
    <video
      ref={ref} className={className} autoPlay={!reduce} muted loop playsInline preload="metadata"
      poster={asset("/video/hero-poster.webp")} aria-label={label} aria-hidden={label ? undefined : true}
    >
      <source src={asset("/video/hero.webm")} type="video/webm" />
      <source src={asset("/video/hero.mp4")} type="video/mp4" />
    </video>
  );
}

export function Hero() {
  const { t } = useI18n();
  const ready = useIntroDone();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const panelY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.15, reduce ? 1.15 : 1.35]);

  const anim = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1, delay, ease: EASE },
  });

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink md:items-center">
      {/* Background: the official video, full-bleed (crisp on mobile, ambient & blurred on desktop) */}
      <motion.div className="absolute inset-0" style={{ scale: bgScale }}>
        <HeroVideo className="h-full w-full object-cover md:blur-2xl md:opacity-45" label={t.hero.videoLabel} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30 md:bg-gradient-to-r md:from-ink md:via-ink/80 md:to-ink/20" />

      {/* Desktop: crisp portrait video panel */}
      <motion.div
        className="absolute right-[6vw] top-1/2 hidden aspect-[9/16] h-[78vh] -translate-y-1/2 md:block"
        style={{ y: panelY }}
        initial={reduce ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={ready ? { clipPath: "inset(0% 0 0 0)" } : undefined}
        transition={{ duration: 1.4, delay: 0.1, ease: EASE }}
      >
        <div className="relative h-full w-full overflow-hidden">
          <HeroVideo className="h-full w-full object-cover" />
          <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/30" />
        </div>
        <span aria-hidden className="absolute -left-6 -top-6 h-24 w-24 border-l border-t border-gold/60" />
        <span aria-hidden className="absolute -bottom-6 -right-6 h-24 w-24 border-b border-r border-gold/60" />
        <p className="absolute -left-16 bottom-0 origin-bottom-left -rotate-90 whitespace-nowrap text-[0.6rem] uppercase tracking-[0.5em] text-stone">
          Gombe · Kinshasa
        </p>
      </motion.div>

      <motion.div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-28 pt-32 md:px-10 md:pb-0" style={{ y: textY, opacity: fade }}>
        <div className="max-w-3xl">
          <motion.div className="mb-8 flex items-center gap-4" {...anim(0.1)}>
            <Monogram className="h-10 w-auto text-gold" />
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </motion.div>
          <h1 className="display text-[clamp(3.3rem,10vw,8.6rem)] text-ivory">
            {t.hero.title.map((line, i) => (
              <span key={i} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${i === 1 ? "italic text-gold" : ""}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={ready ? { y: "0%" } : undefined}
                  transition={{ duration: 1.2, delay: 0.25 + i * 0.13, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="mt-8 max-w-md text-[0.98rem] leading-relaxed text-ivory/75" {...anim(0.75)}>
            {t.hero.subtitle}
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap gap-4" {...anim(0.9)}>
            <Magnetic><a href="#menu" className="btn-gold">{t.hero.ctaMenu}</a></Magnetic>
            <Magnetic><a href="#reservation" className="btn-ghost">{t.hero.ctaReserve}</a></Magnetic>
          </motion.div>
        </div>
      </motion.div>

      <a href="#story" className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.6rem] uppercase tracking-[0.4em] text-stone md:flex" aria-label={t.hero.scroll}>
        <span>{t.hero.scroll}</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/15"><span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-gold" /></span>
      </a>
    </section>
  );
}
