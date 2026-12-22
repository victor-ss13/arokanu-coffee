import type { Metadata } from "next";
import type { PageKey } from "@/config/pages";
import { site } from "@/config/site";
import { allLocales, locales, pathFor, rootLocale, type Locale } from "@/i18n/locales";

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

// For each page.tsx. The link preview image is added when the final hero photo is chosen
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
    },
  };
}
