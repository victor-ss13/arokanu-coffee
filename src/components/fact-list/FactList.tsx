import { SourceLinks } from "@/components/source-links/SourceLinks";
import type { SourceKey } from "@/data/sources";
import type { Locale } from "@/i18n/locales";
import styles from "./FactList.module.scss";

export type Fact = { value: string; text: string; sources: SourceKey[] };

// Large figures in a row, each with its sentence and its source
export function FactList({ locale, facts }: { locale: Locale; facts: Fact[] }) {
  return (
    <dl className={styles.facts}>
      {facts.map(({ value, text, sources }) => (
        <div key={value}>
          <dt>{value}</dt>
          <dd>{text}</dd>
          <dd className={styles.source}>
            <SourceLinks locale={locale} keys={sources} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
