import type { Localized } from "./menu";

export type GalleryCategory = "dishes" | "sushi" | "drinks" | "venue";
export type GalleryImage = { src: string; w: number; h: number; alt: Localized; category: GalleryCategory };

const L = (fr: string, en: string): Localized => ({ fr, en });

/** Official photographs supplied by Jemi's Cuisine. Add new ones here. */
export const gallery: GalleryImage[] = [
  { src: "/images/blossom-lounge.webp", w: 1000, h: 750, category: "venue", alt: L("Salon sous les cerisiers en fleurs, table dressée", "Lounge under the cherry blossoms, laid table") },
  { src: "/images/sushi-boat.webp", w: 1147, h: 860, category: "sushi", alt: L("Plateau de sushis et makis variés", "Platter of assorted sushi and maki") },
  { src: "/images/mixologist.webp", w: 720, h: 960, category: "drinks", alt: L("Mixologue préparant un cocktail fumé", "Mixologist preparing a smoked cocktail") },
  { src: "/images/crane-arch.webp", w: 1000, h: 1778, category: "venue", alt: L("Salle aux arches peintes de grues japonaises", "Dining room with arches painted with Japanese cranes") },
  { src: "/images/grilled-chicken.webp", w: 1000, h: 750, category: "dishes", alt: L("Poulet grillé servi sur feuille de bananier", "Grilled chicken served on banana leaf") },
  { src: "/images/espresso-martini.webp", w: 1000, h: 670, category: "drinks", alt: L("Cocktail au café sous une lampe dorée", "Coffee cocktail under a golden lamp") },
  { src: "/images/sushi-celebration.webp", w: 1200, h: 1201, category: "sushi", alt: L("Makis californiens dressés pour une célébration", "California rolls set for a celebration") },
  { src: "/images/bar.webp", w: 1000, h: 750, category: "venue", alt: L("Le bar et ses alcôves lumineuses", "The bar and its glowing alcoves") },
  { src: "/images/tacos.webp", w: 1000, h: 1333, category: "dishes", alt: L("Tacos croustillants et leur sauce", "Crispy tacos with their sauce") },
  { src: "/images/tiki-cocktail.webp", w: 1000, h: 720, category: "drinks", alt: L("Barman finalisant un cocktail tiki", "Bartender finishing a tiki cocktail") },
  { src: "/images/tempura-dimsum.webp", w: 1000, h: 1778, category: "dishes", alt: L("Tempura de crevettes, dim sum et sauces", "Shrimp tempura, dim sum and sauces") },
  { src: "/images/neon-logo.webp", w: 1000, h: 1333, category: "venue", alt: L("Le monogramme Jemi's en néon bleu", "The Jemi's monogram in blue neon") },
  { src: "/images/cocktail-orange.webp", w: 737, h: 983, category: "drinks", alt: L("Cocktail signature garni de pop-corn", "Signature cocktail topped with popcorn") },
  { src: "/images/yakitori-rice.webp", w: 1000, h: 1333, category: "dishes", alt: L("Brochettes grillées et riz sauté", "Grilled skewers and fried rice") },
  { src: "/images/dining-arches.webp", w: 1000, h: 1333, category: "venue", alt: L("Salle à manger et fenêtres en arches", "Dining room and arched windows") },
  { src: "/images/asian-feast.webp", w: 700, h: 400, category: "sushi", alt: L("Table de spécialités asiatiques et fruits de mer", "Table of Asian specialities and seafood") },
  { src: "/images/neon-table.webp", w: 979, h: 979, category: "venue", alt: L("Table illuminée au logo Jemi's", "Illuminated table with the Jemi's logo") },
  { src: "/images/skewers.webp", w: 1000, h: 1333, category: "dishes", alt: L("Brochettes de poulet et frites", "Chicken skewers and fries") },
];
