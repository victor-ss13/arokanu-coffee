import type { ReactNode } from "react";
import { SiteHeader } from "@/components/header/SiteHeader";
import type { PageKey } from "@/config/pages";
import type { Locale } from "@/i18n/locales";

type PageShellProps = {
  locale: Locale;
  page?: PageKey; // the 404 has none
  children: ReactNode;
};

// What every page has around its content
export function PageShell({ locale, page, children }: PageShellProps) {
  return (
    <>
      <SiteHeader locale={locale} page={page} />
      <main id="main">{children}</main>
    </>
  );
}
