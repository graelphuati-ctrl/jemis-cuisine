import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { restaurant } from "@/config/restaurant";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = restaurant.siteUrl;
  const languages = { fr: base, en: `${base}/en` };
  return [
    { url: base, changeFrequency: "weekly", priority: 1, alternates: { languages } },
    { url: `${base}/en`, changeFrequency: "weekly", priority: 0.9, alternates: { languages } },
  ];
}
