"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { menuCategories, menuItems, type MenuItem } from "@/data/menu";
import { useI18n } from "@/i18n/context";
import { Monogram } from "@/components/ui/Monogram";

const Ctx = createContext<(id: string) => void>(() => {});
export const useOpenDish = () => useContext(Ctx);

const EASE = [0.22, 1, 0.36, 1] as const;

export function DishModalProvider({ children }: { children: React.ReactNode }) {
  const [item, setItem] = useState<MenuItem | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = useCallback((id: string) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setItem(menuItems.find((m) => m.id === id) ?? null);
  }, []);
  const close = useCallback(() => {
    setItem(null);
    lastFocus.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [item, close]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>{item && <DishDialog item={item} onClose={close} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

function DishDialog({ item, onClose }: { item: MenuItem; onClose: () => void }) {
  const { t, locale } = useI18n();
  const cat = menuCategories.find((c) => c.id === item.category);
  const book = () => {
    onClose();
    window.dispatchEvent(new CustomEvent("jemis:prefill-request", { detail: item.name }));
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <motion.div className="fixed inset-0 z-[80] flex items-end justify-center md:items-center md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <button aria-label={t.menu.close} className="absolute inset-0 bg-ink/85 backdrop-blur-md" onClick={onClose} />
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby="dish-title"
        className="relative grid max-h-[92svh] w-full max-w-5xl overflow-y-auto bg-coal md:grid-cols-2"
        initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[520px]">
          {item.image ? (
            <Image src={asset(item.image)} alt={item.name} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-coal-2 to-ink">
              <Monogram className="h-28 w-auto text-gold/25" />
            </div>
          )}
        </div>
        <div className="flex flex-col p-7 md:p-12">
          <button onClick={onClose} autoFocus className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-gold/30 bg-ink/60 text-ivory backdrop-blur hover:text-gold" aria-label={t.menu.close}>
            <X size={18} strokeWidth={1.4} />
          </button>
          {cat && <p className="eyebrow mb-4">{cat.title[locale]}</p>}
          <h3 id="dish-title" className="display text-4xl text-ivory md:text-5xl">{item.name}</h3>
          {item.description && <p className="mt-5 leading-relaxed text-stone">{item.description[locale]}</p>}

          {item.price && (
            <p className="mt-8 font-display text-4xl text-gold">
              {item.price}
              {item.courses && <span className="ml-2 font-sans text-xs uppercase tracking-[0.25em] text-stone">{t.menu.perPerson}</span>}
            </p>
          )}

          {item.variants && (
            <div className="mt-8">
              <p className="mb-3 text-[0.65rem] uppercase tracking-[0.3em] text-stone">{t.menu.variants}</p>
              <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
                {item.variants.map((v) => (
                  <li key={v.label.fr} className="flex items-baseline justify-between py-3">
                    <span className="text-ivory/85">{v.label[locale]}</span>
                    <span className="font-display text-2xl text-gold">{v.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.courses && (
            <div className="mt-8 space-y-5">
              <p className="text-[0.65rem] uppercase tracking-[0.3em] text-stone">{t.menu.courses}</p>
              {item.courses.map((c) => (
                <div key={c.title.fr} className="border-l border-gold/40 pl-4">
                  <p className="font-display text-xl text-ivory">{c.title[locale]}</p>
                  <ul className="mt-1 space-y-1 text-sm text-stone">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          )}

          {!item.price && !item.variants && <p className="mt-8 text-sm uppercase tracking-[0.25em] text-stone">{t.menu.priceOnRequest}</p>}

          <div className="mt-auto pt-10">
            <button onClick={book} className="btn-gold w-full justify-center md:w-auto">{t.menu.order}</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
