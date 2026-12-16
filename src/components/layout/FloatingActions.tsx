"use client";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/i18n/context";
import { whatsappLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function FloatingActions() {
  const { t } = useI18n();
  const { scrollY } = useScroll();
  const [showTop, setShowTop] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => setShowTop(v > 900));

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
            className="flex h-11 w-11 items-center justify-center border border-gold/40 bg-ink/80 text-gold backdrop-blur transition-colors hover:bg-gold hover:text-ink"
            aria-label={t.footer.top}
          >
            <ArrowUp size={18} strokeWidth={1.5} />
          </motion.button>
        )}
      </AnimatePresence>
      <a
        href={whatsappLink(t.whatsapp.message)} target="_blank" rel="noopener noreferrer" aria-label={t.whatsapp.label}
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-gold text-ink shadow-[0_10px_40px_-10px_rgba(198,164,106,.6)] transition-transform duration-500 hover:scale-105"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-gold/30 [animation-duration:2.8s]" aria-hidden />
        <WhatsAppIcon className="relative h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-ink/90 px-3 py-2 text-[0.65rem] uppercase tracking-[0.2em] text-ivory opacity-0 transition-opacity group-hover:opacity-100 md:block">
          {t.whatsapp.label}
        </span>
      </a>
    </div>
  );
}
