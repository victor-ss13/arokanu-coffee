import { locales, type Locale } from "@/i18n/locales";

// 1750 -> "1,750" in English, "1.750" in Portuguese
export const formatNumber = (locale: Locale, value: number, decimals = 0) =>
  value.toLocaleString(locales[locale].htmlLang, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// \u00a0 is a space that never breaks the line: "1,750" and "m" stay together
export const formatAltitude = (locale: Locale, meters: number) =>
  `${formatNumber(locale, meters)}\u00a0m`;

// "US$" and not "$": the buyers come from many countries
export const formatPrice = (locale: Locale, dollars: number) =>
  `US$${formatNumber(locale, dollars, 2)}/lb`;
