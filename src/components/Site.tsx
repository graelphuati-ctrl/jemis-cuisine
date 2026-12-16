"use client";
import { I18nProvider } from "@/i18n/context";
import type { Locale } from "@/i18n/dictionaries";
import { Navbar } from "@/components/layout/Navbar";
import { Intro } from "@/components/layout/Intro";
import { Footer } from "@/components/layout/Footer";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Cursor } from "@/components/ui/Cursor";
import { DishModalProvider } from "@/components/menu/DishModal";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Signature } from "@/components/sections/Signature";
import { MenuSection } from "@/components/sections/MenuSection";
import { Experience } from "@/components/sections/Experience";
import { Gallery } from "@/components/sections/Gallery";
import { Reservation } from "@/components/sections/Reservation";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";

export function Site({ locale }: { locale: Locale }) {
  return (
    <I18nProvider locale={locale}>
      <DishModalProvider>
        <Intro />
        <Cursor />
        <Navbar />
        <main>
          <Hero />
          <Story />
          <Signature />
          <MenuSection />
          <Experience />
          <Gallery />
          <Reservation />
          <Reviews />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </DishModalProvider>
    </I18nProvider>
  );
}
