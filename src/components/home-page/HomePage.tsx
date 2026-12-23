import { Hero } from "@/components/hero/Hero";
import { PageShell } from "@/components/page-shell/PageShell";
import type { Locale } from "@/i18n/locales";

// The lots, the processing steps and the closing section come next
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} page="home">
      <Hero locale={locale} />
    </PageShell>
  );
}
