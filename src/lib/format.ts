import { bagKilos, type OrderSize } from "@/data/lots";
import { languages, type Locale } from "@/i18n/languages";

// The words of the dictionary these functions need. dict.lots has them
type BagWords = { bag: string; bags: string };

// 1750 -> "1,750" in English, "1.750" in Portuguese
export const formatNumber = (locale: Locale, value: number, decimals = 0) =>
  value.toLocaleString(languages[locale].htmlLang, {
    useGrouping: "always", // some languages leave out the separator of 1.750
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

// \u00a0 is a space that never breaks the line: "1,750" and "m" stay together
export const formatAltitude = (locale: Locale, meters: number) =>
  `${formatNumber(locale, meters)}\u00a0m`;

// "US$" and not "$": the buyers come from many countries
export const formatPrice = (locale: Locale, dollars: number) =>
  languages[locale].pricePerPound(formatNumber(locale, dollars, 2));

// "1–9 bags", "50+ bags"
export const formatOrderSize = ({ bags }: BagWords, { from, to }: OrderSize) =>
  `${from}${to ? `–${to}` : "+"} ${bags}`;

// "1 bag", "10 bags"
export const formatBags = (locale: Locale, { bag, bags }: BagWords, count: number) =>
  `${formatNumber(locale, count)} ${count === 1 ? bag : bags}`;

// "600 kg"
export const formatWeight = (locale: Locale, bags: number) =>
  `${formatNumber(locale, bags * bagKilos)} kg`;
