"use client";
import { asset } from "@/lib/asset";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { menuCategories, menuItems, type MenuItem } from "@/data/menu";
import { useI18n } from "@/i18n/context";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { useOpenDish } from "@/components/menu/DishModal";

const EASE = [0.22, 1, 0.36, 1] as const;

const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function priceLabel(item: MenuItem) {
  if (item.price) return item.price;
  if (item.variants) return item.variants.map((v) => v.price).join(" · ");
  return "";
}

function DishCard({ item }: { item: MenuItem }) {
  const open = useOpenDish();
  const { locale, t } = useI18n();
  return (
    <motion.button
      layout onClick={() => open(item.id)} data-cursor="view" data-cursor-label={locale === "fr" ? "Voir" : "View"}
      className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-coal text-left transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-1.5"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.6, ease: EASE }}
    >
      <Image src={asset(item.image!)} alt={item.name} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 90vw" className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <span aria-hidden className="absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-20deg] bg-gradient-to-r from-transparent via-gold-soft/15 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />
      <div className="relative p-6">
        <h4 className="font-display text-3xl leading-tight text-ivory">{item.name}</h4>
        {item.description && (
          <p className="mt-2 line-clamp-2 max-h-0 text-sm text-stone opacity-0 transition-all duration-700 group-hover:max-h-12 group-hover:opacity-100 group-focus-visible:max-h-12 group-focus-visible:opacity-100">
            {item.description[locale]}
          </p>
        )}
        <div className="mt-4 flex items-center justify-between border-t border-gold/25 pt-4">
          <span className="font-display text-2xl text-gold">{priceLabel(item) || t.menu.priceOnRequest}</span>
          <span className="text-[0.6rem] uppercase tracking-[0.3em] text-ivory/70 transition-colors group-hover:text-gold">→</span>
        </div>
      </div>
    </motion.button>
  );
}

function DishRow({ item }: { item: MenuItem }) {
  const open = useOpenDish();
  const { locale, t } = useI18n();
  return (
    <motion.li layout initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: EASE }}>
      <button onClick={() => open(item.id)} className="group relative w-full py-5 text-left">
        <div className="flex items-baseline gap-4">
          <span className="font-display text-[1.45rem] leading-tight text-ivory transition-colors duration-500 group-hover:text-gold-soft md:text-[1.6rem]">{item.name}</span>
          <span aria-hidden className="relative mb-1.5 h-px flex-1 bg-ivory/10">
            <span className="absolute inset-0 origin-left scale-x-0 bg-gold/70 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-x-100" />
          </span>
          <span className="whitespace-nowrap font-display text-xl text-gold">{priceLabel(item) || t.menu.priceOnRequest}</span>
        </div>
        {item.description && <p className="mt-1.5 max-w-xl pr-10 text-sm leading-relaxed text-stone">{item.description[locale]}</p>}
        {item.variants && (
          <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-stone/80">
            {item.variants.map((v) => `${v.label[locale]} ${v.price}`).join("  ·  ")}
          </p>
        )}
      </button>
    </motion.li>
  );
}

function CategoryBlock({ catId, items }: { catId: string; items: MenuItem[] }) {
  const { locale } = useI18n();
  const cat = menuCategories.find((c) => c.id === catId)!;
  const withImg = items.filter((i) => i.image);
  const rows = items.filter((i) => !i.image);
  return (
    <motion.div layout className="mb-20 last:mb-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="mb-8 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-gold/20 pb-5">
        <h3 className="display text-4xl text-ivory md:text-5xl">{cat.title[locale]}</h3>
        {cat.subtitle && <p className="font-display text-lg italic text-gold">{cat.subtitle[locale]}</p>}
      </div>
      {withImg.length > 0 && (
        <div className={`mb-6 grid gap-5 sm:grid-cols-2 ${withImg.length > 2 ? "lg:grid-cols-3" : ""}`}>
          {withImg.map((i) => <DishCard key={i.id} item={i} />)}
        </div>
      )}
      {rows.length > 0 && <ul className="grid gap-x-16 lg:grid-cols-2">{rows.map((i) => <DishRow key={i.id} item={i} />)}</ul>}
      {cat.note && <p className="mt-6 text-sm italic text-stone">{cat.note[locale]}</p>}
    </motion.div>
  );
}

export function MenuSection() {
  const { t, locale } = useI18n();
  const [active, setActive] = useState<string>(menuCategories[0].id);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return menuItems.filter((i) => {
      if (!q) return active === "all" || i.category === active;
      const cat = menuCategories.find((c) => c.id === i.category);
      const hay = normalize([i.name, i.description?.fr, i.description?.en, cat?.title.fr, cat?.title.en, ...(i.courses?.flatMap((c) => c.items) ?? [])].join(" "));
      return hay.includes(q);
    });
  }, [active, query]);

  const groups = menuCategories.map((c) => ({ id: c.id, items: filtered.filter((i) => i.category === c.id) })).filter((g) => g.items.length);

  const tabs = [{ id: "all", label: t.menu.all }, ...menuCategories.map((c) => ({ id: c.id, label: c.title[locale] }))];

  return (
    <section id="menu" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="mb-14 grid gap-8 md:grid-cols-2 md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">{t.menu.eyebrow}</p></Reveal>
            <RevealTitle lines={[t.menu.title]} className="display text-[clamp(3rem,8vw,7rem)] text-ivory" />
          </div>
          <Reveal className="md:justify-self-end">
            <p className="mb-6 max-w-sm text-stone">{t.menu.intro}</p>
            <label className="relative flex items-center border-b border-ivory/20 focus-within:border-gold md:w-96">
              <Search size={18} strokeWidth={1.4} className="text-gold" aria-hidden />
              <span className="sr-only">{t.menu.search}</span>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t.menu.search}
                className="w-full bg-transparent px-3 py-3 text-ivory placeholder:text-stone/70 focus:outline-none [&::-webkit-search-cancel-button]:hidden" />
              {query && <button onClick={() => setQuery("")} aria-label={t.menu.clear} className="p-2 text-stone hover:text-gold"><X size={16} /></button>}
            </label>
          </Reveal>
        </div>

        {/* Category navigation — sticky, swipeable on mobile */}
        <div className="sticky top-[60px] z-30 -mx-5 mb-14 border-y border-ivory/10 bg-ink/90 backdrop-blur-xl md:top-[68px] md:-mx-10">
          <LayoutGroup>
            <div role="tablist" aria-label={t.menu.title} className="no-scrollbar flex gap-1 overflow-x-auto px-5 md:px-10">
              {tabs.map((tab) => (
                <button key={tab.id} role="tab" aria-selected={!query && active === tab.id}
                  onClick={() => { setActive(tab.id); setQuery(""); document.getElementById("menu-list")?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                  className={`relative shrink-0 px-4 py-4 text-[0.66rem] uppercase tracking-[0.24em] transition-colors ${!query && active === tab.id ? "text-gold" : "text-stone hover:text-ivory"}`}>
                  {tab.label}
                  {!query && active === tab.id && <motion.span layoutId="menu-tab" className="absolute inset-x-3 bottom-0 h-px bg-gold" transition={{ duration: 0.5, ease: EASE }} />}
                </button>
              ))}
            </div>
          </LayoutGroup>
        </div>

        <div id="menu-list" className="scroll-mt-40" aria-live="polite">
          <p className="mb-10 text-xs uppercase tracking-[0.3em] text-stone">{t.menu.results(filtered.length)}</p>
          <AnimatePresence mode="popLayout">
            {groups.length ? (
              groups.map((g) => <CategoryBlock key={g.id + active} catId={g.id} items={g.items} />)
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center">
                <p className="font-display text-3xl text-ivory">{t.menu.empty}</p>
                <button onClick={() => { setQuery(""); setActive("all"); }} className="btn-ghost mt-8">{t.menu.clear}</button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
