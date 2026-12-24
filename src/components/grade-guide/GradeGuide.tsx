import type { CSSProperties } from "react";
import { SourceLinks } from "@/components/source-links/SourceLinks";
import { screens } from "@/data/screens";
import { locales, type Locale } from "@/i18n/locales";
import { formatNumber } from "@/lib/format";
import styles from "./GradeGuide.module.scss";

// How to read a grade such as A-18: the letter, then the number
export function GradeGuide({ locale }: { locale: Locale }) {
  const { grades, screens: sizes } = locales[locale].dict.quality;

  return (
    <div className="section">
      <div className={`container ${styles.guide}`}>
        <section aria-labelledby="grades-title">
          <h2 id="grades-title">{grades.title}</h2>
          <p>{grades.text}</p>
          <dl className={styles.grades}>
            {grades.list.map(({ grade, limit, cup }) => (
              <div key={grade}>
                <dt>{grade}</dt>
                <dd className={styles.limit}>{limit}</dd>
                <dd>{cup}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.note}>
            <SourceLinks locale={locale} keys={["cic"]} />
          </p>
        </section>

        <section aria-labelledby="screens-title">
          <h2 id="screens-title">{sizes.title}</h2>
          <p>{sizes.text}</p>
          <ul className={styles.screens}>
            {screens.map(({ number, hole }) => (
              // The hole goes to the CSS as a number, and the CSS turns it into a size
              <li key={number} style={{ "--hole": hole } as CSSProperties}>
                <span className="sr-only">{sizes.screen} </span>
                <strong>{number}</strong>
                <span>{formatNumber(locale, hole, 2)} mm</span>
              </li>
            ))}
          </ul>
          <p className={styles.note}>
            {sizes.note} <SourceLinks locale={locale} keys={["cic"]} />
          </p>
        </section>
      </div>
    </div>
  );
}
