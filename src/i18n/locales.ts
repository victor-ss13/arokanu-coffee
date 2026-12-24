import { pages, type PageKey } from "@/config/pages";
import { en, type Dictionary } from "@/i18n/en";

// To add a language: add it here, write its dictionary and add app/[lang]/
export type Locale = "en";

type LocaleInfo = {
  dict: Dictionary;
  htmlLang: string; // <html lang> and hreflang
  ogLocale: string; // og:locale
  name: string; // the language's name, written in that language
};

// The language served at "/". A Brazilian site sets "pt" here
export const rootLocale: Locale = "en";

export const locales: Record<Locale, LocaleInfo> = {
  en: { dict: en, htmlLang: "en", ogLocale: "en_US", name: "English" },
};

export const allLocales = Object.keys(locales) as Locale[];

// The URL of a page in a language: "/", "/coffees", and later "/pt" or "/pt/coffees"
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
