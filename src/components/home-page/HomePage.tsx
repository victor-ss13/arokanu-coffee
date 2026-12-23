import { locales, type Locale } from "@/i18n/locales";
import { PageShell } from "@/components/page-shell/PageShell";

// Placeholder: the hero and the other sections come next
export function HomePage({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];

  return (
    <PageShell locale={locale} page="home">
      <div className="container section">
        <h1>{dict.home.title}</h1>
        <p>{dict.home.text}</p>
      </div>
    </PageShell>
  );
}
