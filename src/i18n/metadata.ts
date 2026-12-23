import type { Metadata } from "next";
import type { PageKey } from "@/config/pages";
import { site } from "@/config/site";
import { allLocales, locales, pathFor, rootLocale, type Locale } from "@/i18n/locales";

// Built by scripts/make-share-image.mjs. No text in it, so every language shares it
const shareImage = { url: "/images/share.jpg", width: 1200, height: 630 };

// For the layouts: a page that forgets its own metadata still gets the noindex
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url), // makes the URLs of each page absolute
  robots: site.preview ? { index: false, follow: false } : undefined,
};

// hreflang, only when there is more than one language
function languageAlternates(page: PageKey): Metadata["alternates"] {
  if (allLocales.length < 2) return undefined;
  const languages = Object.fromEntries(
    allLocales.map((locale) => [locales[locale].htmlLang, pathFor(locale, page)]),
  );
  return { languages: { ...languages, "x-default": pathFor(rootLocale, page) } };
}

// For each page.tsx.
export function pageMetadata(locale: Locale, page: PageKey): Metadata {
  const { dict, ogLocale } = locales[locale];
  const { title, description } = dict.meta[page];

  return {
    title,
    description,
    alternates: languageAlternates(page),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: pathFor(locale, page),
      locale: ogLocale,
      images: [{ ...shareImage, alt: dict.shareImageAlt }],
    },
    // Next fills the Twitter title, description and image from openGraph
    twitter: { card: "summary_large_image" },
  };
}
