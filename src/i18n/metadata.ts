import type { Metadata } from "next";
import type { PageKey } from "@/config/pages";
import { site } from "@/config/site";
import type { Lot } from "@/data/lots";
import { allLocales, locales, lotPath, pathFor, rootLocale, type Locale } from "@/i18n/locales";

// Built by scripts/make-share-image.mjs. No text in it, so every language shares it
const shareImage = { url: "/images/share.jpg", width: 1200, height: 630 };

// For the layouts: a page that forgets its own metadata still gets the noindex
export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url), // makes the URLs of each page absolute
  robots: site.preview ? { index: false, follow: false } : undefined,
};

// The address of one page in each language
type PathIn = (locale: Locale) => string;

// hreflang, only when there is more than one language
function languageAlternates(pathIn: PathIn): Metadata["alternates"] {
  if (allLocales.length < 2) return undefined;
  const languages = Object.fromEntries(
    allLocales.map((locale) => [locales[locale].htmlLang, pathIn(locale)]),
  );
  return { languages: { ...languages, "x-default": pathIn(rootLocale) } };
}

type PageText = { title: string; description: string };

function buildMetadata(locale: Locale, pathIn: PathIn, { title, description }: PageText): Metadata {
  const { dict, ogLocale } = locales[locale];

  return {
    title,
    description,
    alternates: languageAlternates(pathIn),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: pathIn(locale),
      locale: ogLocale,
      images: [{ ...shareImage, alt: dict.shareImageAlt }],
    },
    // Next fills the Twitter title, description and image from openGraph
    twitter: { card: "summary_large_image" },
  };
}

// For each page.tsx.
export const pageMetadata = (locale: Locale, page: PageKey) =>
  buildMetadata(locale, (each) => pathFor(each, page), locales[locale].dict.meta[page]);

// For the sheet of a lot. The browser suggests the title as the name of the PDF
export const lotMetadata = (locale: Locale, lot: Lot) =>
  buildMetadata(locale, (each) => lotPath(each, lot.slug), {
    title: `${lot.name}: ${site.name}`,
    description: locales[locale].dict.lotSheet.metaDescription,
  });
