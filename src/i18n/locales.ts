import { pages, type PageKey } from "@/config/pages";
import { de } from "@/i18n/de";
import { en, type Dictionary } from "@/i18n/en";
import { fr } from "@/i18n/fr";
import { it } from "@/i18n/it";
import { ja } from "@/i18n/ja";
import { languages, rootLocale, type Locale } from "@/i18n/languages";
import { pt } from "@/i18n/pt";

export { rootLocale, type Locale };

type LocaleInfo = (typeof languages)[Locale] & { dict: Dictionary };

// Every text of the site, in every language. Only for components that run in the build: one with
// "use client" receives its texts as props, or the visitor would download all the languages.
// To add a language: add it to languages.ts, write its dictionary and add it here
export const locales: Record<Locale, LocaleInfo> = {
  en: { ...languages.en, dict: en },
  de: { ...languages.de, dict: de },
  it: { ...languages.it, dict: it },
  fr: { ...languages.fr, dict: fr },
  pt: { ...languages.pt, dict: pt },
  ja: { ...languages.ja, dict: ja },
};

export const allLocales = Object.keys(languages) as Locale[];

// The address of one page in each language
export type PathIn = (locale: Locale) => string;

// The URL of a page in a language: "/", "/coffees", and "/pt" or "/pt/coffees"
export function pathFor(locale: Locale, page: PageKey = "home") {
  const prefix = locale === rootLocale ? "" : `/${locale}`;
  return `${prefix}${pages[page]}`.replace(/(.)\/$/, "$1");
}

// The sheet of a lot: "/coffees/ridge-select"
export const lotPath = (locale: Locale, slug: string) => `${pathFor(locale, "coffees")}/${slug}`;

// The request form with the lot already chosen
export const samplePath = (locale: Locale, slug: string) =>
  `${pathFor(locale, "request")}?lot=${slug}`;

// The same form, open on "Something else"
export const contactPath = (locale: Locale) => `${pathFor(locale, "request")}?topic=question`;

// Languages that get a URL prefix: every one but the root
export const prefixedLocales = allLocales.filter((locale) => locale !== rootLocale);

export const isPrefixedLocale = (value: string): value is Locale =>
  (prefixedLocales as string[]).includes(value);
