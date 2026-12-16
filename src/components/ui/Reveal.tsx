"use client";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fades/slides content in when it enters the viewport. Content stays readable without JS animation. */
export function Reveal({
  children, delay = 0, y = 28, className = "", as = "div",
}: { children: React.ReactNode; delay?: number; y?: number; className?: string; as?: "div" | "li" | "span" }) {
  const reduce = useReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

/** Line-by-line masked title reveal (observer sits on the heading, not on the clipped lines). */
export function RevealTitle({ lines, className = "", delay = 0, as = "h2" }: { lines: string[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" }) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const v: Variants = {
    hidden: { y: "110%" },
    show: (i: number) => ({ y: "0%", transition: { duration: 1.1, delay: delay + i * 0.12, ease: EASE } }),
  };
  return (
    <Tag className={className} initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, margin: "-5% 0px" }}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em]">
          <motion.span className="block" custom={i} variants={v}>
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function GoldRule({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden
      className={`block h-px origin-left bg-gradient-to-r from-gold via-gold/60 to-transparent ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: EASE }}
    />
  );
}
