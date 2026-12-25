// The languages and how each one writes numbers and prices. No texts here: a component that runs
// in the browser can import this file without downloading the dictionary of every language
export type Locale = "en" | "de" | "it" | "fr" | "pt" | "ja";

type Language = {
  htmlLang: string; // <html lang>, hreflang and the format of the numbers
  ogLocale: string; // og:locale
  name: string; // the language's name, written in that language
  colon: string; // French puts a space before it, Japanese has its own
  pricePerPound: (amount: string) => string; // "5.60" -> "US$5.60/lb"
};

// The language served at "/". A Brazilian site sets "pt" here
export const rootLocale: Locale = "en";

// In the order of the language switcher. \u00a0 is a space that never breaks the line
export const languages: Record<Locale, Language> = {
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    name: "English",
    colon: ": ",
    pricePerPound: (amount) => `US$${amount}/lb`,
  },
  de: {
    htmlLang: "de",
    ogLocale: "de_DE",
    name: "Deutsch",
    colon: ": ",
    pricePerPound: (amount) => `${amount}\u00a0US$/lb`,
  },
  it: {
    htmlLang: "it",
    ogLocale: "it_IT",
    name: "Italiano",
    colon: ": ",
    pricePerPound: (amount) => `${amount}\u00a0USD/lb`,
  },
  fr: {
    htmlLang: "fr",
    ogLocale: "fr_FR",
    name: "Français",
    colon: "\u00a0: ",
    pricePerPound: (amount) => `${amount}\u00a0$US/lb`,
  },
  pt: {
    htmlLang: "pt-BR",
    ogLocale: "pt_BR",
    name: "Português",
    colon: ": ",
    pricePerPound: (amount) => `US$\u00a0${amount}/lb`,
  },
  ja: {
    htmlLang: "ja",
    ogLocale: "ja_JP",
    name: "日本語",
    colon: "：",
    pricePerPound: (amount) => `US$${amount}/lb`,
  },
};
