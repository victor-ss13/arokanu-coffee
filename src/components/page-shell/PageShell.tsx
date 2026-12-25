import type { ReactNode } from "react";
import { SiteHeader } from "@/components/header/SiteHeader";
import type { PageKey } from "@/config/pages";
import { pathFor, type Locale, type PathIn } from "@/i18n/locales";
import { SiteFooter } from "@/components/footer/SiteFooter";

type PageShellProps = {
  locale: Locale;
  page?: PageKey; // the 404 and the sheets of the lots have none
  pathIn?: PathIn; // the address of this page in each language, when `page` does not say it
  children: ReactNode;
};

// What every page has around its content
export function PageShell({ locale, page, pathIn, children }: PageShellProps) {
  const samePage = pathIn ?? ((each: Locale) => pathFor(each, page));

  return (
    <>
      <SiteHeader locale={locale} page={page} pathIn={samePage} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} page={page} />
    </>
  );
}
