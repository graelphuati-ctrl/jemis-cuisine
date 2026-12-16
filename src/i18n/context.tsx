"use client";
import { createContext, useContext } from "react";
import { dictionaries, type Dictionary, type Locale } from "./dictionaries";

const Ctx = createContext<{ locale: Locale; t: Dictionary }>({ locale: "fr", t: dictionaries.fr });

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <Ctx.Provider value={{ locale, t: dictionaries[locale] }}>{children}</Ctx.Provider>;
}
export const useI18n = () => useContext(Ctx);
export const localePath = (l: Locale) => (l === "fr" ? "/" : "/en");
