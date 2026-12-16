"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Monogram } from "@/components/ui/Monogram";
import { INTRO_EVENT, INTRO_KEY } from "@/lib/intro";
import { useI18n } from "@/i18n/context";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Short cinematic intro (≈2s), shown once per browser session.
 * Black screen → monogram → gold light sweep → reveal. Skippable, never blocks for long.
 */
export function Intro() {
  const { t } = useI18n();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => finish(), 2300);
    return () => window.clearTimeout(id);
  }, []);

  function finish() {
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
    document.body.style.overflow = "";
    document.documentElement.classList.add("intro-seen");
    setShow(false);
    window.dispatchEvent(new Event(INTRO_EVENT));
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          id="intro"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: EASE }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
        >
          <div className="relative flex flex-col items-center">
            <motion.div initial={{ opacity: 0, scale: 0.92, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} transition={{ duration: 1.1, ease: EASE }}>
              <Monogram className="h-24 w-auto text-gold md:h-28" />
            </motion.div>
            <motion.p
              className="mt-6 font-display text-3xl tracking-[0.42em] text-ivory md:text-4xl"
              initial={{ opacity: 0, letterSpacing: "0.7em" }}
              animate={{ opacity: 1, letterSpacing: "0.42em" }}
              transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
            >
              JEMI&apos;S
            </motion.p>
            <motion.p className="mt-2 text-[0.6rem] tracking-[0.7em] text-gold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }}>
              CUISINE
            </motion.p>
          </div>
          {/* gold light sweep */}
          <motion.span
            aria-hidden
            className="absolute left-0 top-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
            initial={{ x: "-100%", opacity: 0 }}
            animate={{ x: "300%", opacity: [0, 1, 1, 0] }}
            transition={{ duration: 1.4, delay: 0.8, ease: "easeInOut" }}
          />
          <button onClick={finish} className="absolute bottom-8 right-8 text-[0.65rem] uppercase tracking-[0.3em] text-stone transition-colors hover:text-gold">
            {t.intro.skip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
