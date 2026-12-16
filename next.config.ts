import type { NextConfig } from "next";

/** STATIC_EXPORT=1 npm run build → fully static site in /out (for any static host). */
const isExport = process.env.STATIC_EXPORT === "1";
/** Sub-path when hosted under a folder (e.g. GitHub Pages: "/jemis-cuisine"). */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  ...(basePath ? { basePath } : {}),
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85], unoptimized: isExport },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
