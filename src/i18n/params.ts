import { notFound } from "next/navigation";
import { isPrefixedLocale } from "@/i18n/locales";

// What Next gives to the pages inside app/[lang]/: the "pt" of "/pt/coffees"
export type LangProps = { params: Promise<{ lang: string }> };

// Turns that text into a Locale. Anything else is a 404
export async function readLocale(params: LangProps["params"]) {
  const { lang } = await params;
  if (!isPrefixedLocale(lang)) notFound();
  return lang;
}
