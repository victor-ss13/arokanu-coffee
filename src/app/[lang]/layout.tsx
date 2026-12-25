import type { ReactNode } from "react";
import { OrganizationJsonLd } from "@/components/organization-json-ld/OrganizationJsonLd";
import { RootDocument } from "@/components/root-document/RootDocument";
import { locales, prefixedLocales } from "@/i18n/locales";
import { baseMetadata } from "@/i18n/metadata";
import { readLocale, type LangProps } from "@/i18n/params";

export const metadata = baseMetadata;

// The build writes these pages once for each language. Any other address is a 404
export const generateStaticParams = () => prefixedLocales.map((lang) => ({ lang }));
export const dynamicParams = false;

// Root layout of every language but the one at "/"
export default async function RootLayout({
  children,
  params,
}: LangProps & { children: ReactNode }) {
  const { dict, htmlLang } = locales[await readLocale(params)];

  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <OrganizationJsonLd />
      {children}
    </RootDocument>
  );
}
