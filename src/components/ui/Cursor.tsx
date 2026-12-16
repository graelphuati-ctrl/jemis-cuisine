"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type Mode = "default" | "link" | "view";

/**
 * Custom cursor (desktop / fine pointer only). Elements can set
 * data-cursor="view" (photos, dish cards) to show a "VIEW" lens; links & buttons grow the ring.
 */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!mq.matches) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");
    const move = (e: PointerEvent) => {
      x.set(e.clientX); y.set(e.clientY);
      const el = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button, input, select, textarea, label") as HTMLElement | null;
      if (!el) { setMode("default"); return; }
      const c = el.dataset.cursor;
      if (c === "view") { setMode("view"); setLabel(el.dataset.cursorLabel ?? "View"); }
      else setMode("link");
    };
    const leave = () => { x.set(-100); y.set(-100); };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;
  const size = mode === "view" ? 88 : mode === "link" ? 46 : 30;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <motion.div className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" style={{ x, y }} />
      <motion.div
        className="absolute left-0 top-0 flex items-center justify-center rounded-full border border-gold/70 text-[0.6rem] uppercase tracking-[0.3em] text-ink"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: size, height: size, backgroundColor: mode === "view" ? "rgba(198,164,106,0.92)" : "rgba(198,164,106,0)" }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
      >
        {mode === "view" && <span className="font-semibold">{label}</span>}
      </motion.div>
    </div>
  );
}
