"use client";
import { asset } from "@/lib/asset";
import { useI18n } from "@/i18n/context";
import { locales, type Locale } from "@/i18n/dictionaries";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();
  const go = (l: Locale) => {
    if (l === locale) return;
    try { sessionStorage.setItem("jemis-intro-seen", "1"); } catch {}
    window.location.assign(asset(l === "fr" ? "/" : "/en/") + window.location.hash);
  };
  return (
    <div className={`items-center gap-1 text-[0.68rem] tracking-[0.2em] ${className || "flex"}`} role="group" aria-label={t.nav.language}>
      {locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-stone/50">/</span>}
          <button onClick={() => go(l)} lang={l} aria-pressed={l === locale}
            className={`px-1 py-2 uppercase transition-colors ${l === locale ? "text-gold" : "text-stone hover:text-ivory"}`}>
            {l}
          </button>
        </span>
      ))}
    </div>
  );
}
