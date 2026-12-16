"use client";
import { useEffect, useState } from "react";

export const INTRO_KEY = "jemis-intro-seen";
export const INTRO_EVENT = "jemis:intro-done";

/** Inline script (runs before paint) that skips the intro for returning visitors / reduced motion. */
export const introBootScript = `try{if(sessionStorage.getItem('${INTRO_KEY}')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro-seen')}}catch(e){document.documentElement.classList.add('intro-seen')}`;

/** True once the intro has finished (or was skipped) — used to start the hero choreography. */
export function useIntroDone() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDone(true);
      return;
    }
    const on = () => setDone(true);
    window.addEventListener(INTRO_EVENT, on);
    return () => window.removeEventListener(INTRO_EVENT, on);
  }, []);
  return done;
}
