import { SourceLinks } from "@/components/source-links/SourceLinks";
import type { SourceKey } from "@/data/sources";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./RegionFacts.module.scss";

// In the order of the page. The texts are in the dictionary, under the same names
const facts: { key: "altitude" | "growers" | "harvest"; sources: SourceKey[] }[] = [
  { key: "altitude", sources: ["arokara", "baroida"] },
  { key: "growers", sources: ["country"] },
  { key: "harvest", sources: ["country"] },
];

export function RegionFacts({ locale }: { locale: Locale }) {
  const texts = locales[locale].dict.origin.facts;

  return (
    <div className="section">
      <dl className={`container ${styles.facts}`}>
        {facts.map(({ key, sources }) => (
          <div key={key}>
            <dt>{texts[key].value}</dt>
            <dd>{texts[key].text}</dd>
            <dd className={styles.source}>
              <SourceLinks locale={locale} keys={sources} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
