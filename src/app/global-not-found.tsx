import type { Metadata } from "next";
import { RootDocument } from "@/components/root-document/RootDocument";
import { locales, rootLocale } from "@/i18n/locales";
import { PageShell } from "@/components/page-shell/PageShell";

const { dict, htmlLang } = locales[rootLocale];

// Next adds noindex to the 404 by itself
export const metadata: Metadata = { title: dict.notFound.metaTitle };

// With one root layout per language the 404 uses none of them: it builds its own <html>
export default function GlobalNotFound() {
  return (
    <RootDocument lang={htmlLang} skipLabel={dict.a11y.skipToContent}>
      <PageShell locale={rootLocale}>
        <div className="container section">
          <h1>{dict.notFound.title}</h1>
          <p>{dict.notFound.text}</p>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- <Link> here would also send JavaScript to the home page */}
          <a className="page-link" href="/">
            {dict.notFound.home}
          </a>
        </div>
      </PageShell>
    </RootDocument>
  );
}
