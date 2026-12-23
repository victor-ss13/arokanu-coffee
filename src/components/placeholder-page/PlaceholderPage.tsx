import { PageShell } from "@/components/page-shell/PageShell";
import type { PageKey } from "@/config/pages";
import { locales, type Locale } from "@/i18n/locales";

// Keeps the links working until each page has its own component
export function PlaceholderPage({ locale, page }: { locale: Locale; page: PageKey }) {
  const { dict } = locales[locale];

  return (
    <PageShell locale={locale} page={page}>
      <div className="container section">
        <h1>{dict.nav[page]}</h1>
        <p>{dict.placeholder}</p>
      </div>
    </PageShell>
  );
}
