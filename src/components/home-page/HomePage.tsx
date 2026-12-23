import { CurrentLots } from "@/components/current-lots/CurrentLots";
import { Hero } from "@/components/hero/Hero";
import { PageShell } from "@/components/page-shell/PageShell";
import type { Locale } from "@/i18n/locales";
import styles from "./HomePage.module.scss";
import { Processing } from "@/components/processing/Processing";

// The closing section comes next
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} page="home">
      <div className={styles.opening}>
        <Hero locale={locale} />
        <CurrentLots locale={locale} />
      </div>
      <Processing locale={locale} />
    </PageShell>
  );
}
