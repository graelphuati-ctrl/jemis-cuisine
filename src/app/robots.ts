import type { MetadataRoute } from "next";
export const dynamic = "force-static";
import { restaurant } from "@/config/restaurant";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/" }], sitemap: `${restaurant.siteUrl}/sitemap.xml`, host: restaurant.siteUrl };
}
