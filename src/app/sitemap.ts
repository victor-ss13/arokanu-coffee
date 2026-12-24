import type { MetadataRoute } from "next";
import { allPages } from "@/config/pages";
import { site } from "@/config/site";
import { lots } from "@/data/lots";
import { allLocales, lotPath, pathFor } from "@/i18n/locales";

// Required by the static export: written as a file at build time
export const dynamic = "force-static";

// In preview the file is written empty and robots.txt does not point to it
export default function sitemap(): MetadataRoute.Sitemap {
  if (site.preview) return [];
  return allLocales
    .flatMap((locale) => [
      ...allPages.map((page) => pathFor(locale, page)),
      ...lots.map((lot) => lotPath(locale, lot.slug)),
    ])
    .map((path) => ({ url: new URL(path, site.url).href }));
}
