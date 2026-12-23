import type { ReactNode } from "react";
import { OrganizationJsonLd } from "@/components/organization-json-ld/OrganizationJsonLd";
import { RootDocument } from "@/components/root-document/RootDocument";
import { locales, rootLocale } from "@/i18n/locales";
import { baseMetadata } from "@/i18n/metadata";

const { dict, htmlLang } = locales[rootLocale];

export const metadata = baseMetadata;

// Root layout of the language served at "/"
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <OrganizationJsonLd />
      {children}
    </RootDocument>
  );
}
