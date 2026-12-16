import type { Metadata } from "next";
import { cormorant, manrope } from "./fonts";
import { Monogram } from "@/components/ui/Monogram";
import "./globals.css";
/* eslint-disable @next/next/no-html-link-for-pages -- separate root layouts require full page loads */

export const metadata: Metadata = { title: "404 — Jemi's Cuisine", robots: { index: false } };

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="flex min-h-svh flex-col items-center justify-center bg-ink px-6 text-center">
        <Monogram className="h-20 w-auto text-gold" />
        <p className="mt-10 font-display text-[7rem] leading-none text-ivory">404</p>
        <h1 className="mt-4 font-display text-3xl text-ivory">Cette page n&apos;existe pas · This page does not exist</h1>
        <div className="mt-10 flex gap-4">
          <a href="/" className="btn-gold">Accueil</a>
          <a href="/en" className="btn-ghost">Home</a>
        </div>
      </body>
    </html>
  );
}
