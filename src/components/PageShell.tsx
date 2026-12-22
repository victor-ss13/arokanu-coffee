import type { ReactNode } from "react";
import type { PageKey } from "@/config/pages";
import { locales, type Locale } from "@/i18n/locales";

type PageShellProps = {
  locale: Locale;
  page?: PageKey;
  children: ReactNode;
};

export function PageShell({ locale, children }: PageShellProps) {
  const { dict } = locales[locale];

  return (
    <>
      <p>{dict.demoNotice}</p>
      <main id="main">{children}</main>
    </>
  );
}
