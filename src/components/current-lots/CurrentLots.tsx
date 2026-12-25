import { altitudeScale, lots } from "@/data/lots";
import { locales, lotPath, samplePath, type Locale } from "@/i18n/locales";
import { formatAltitude, formatNumber, formatPrice } from "@/lib/format";
import styles from "./CurrentLots.module.scss";
import { AltitudeMark } from "@/components/altitude-mark/AltitudeMark";

export function CurrentLots({ locale }: { locale: Locale }) {
  const { dict, colon } = locales[locale];
  const { title, exampleData, columns, scale, processes } = dict.lots;
  const range = `${formatNumber(locale, altitudeScale.min)}–${formatAltitude(locale, altitudeScale.max)}`;

  return (
    <section id="lots" className={styles.lots} aria-labelledby="lots-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.heading}>
            <h2 id="lots-title">{title}</h2>
            <p>{exampleData}</p>
          </div>

          <div className={styles.table}>
            {/* Hidden from screen readers: each value below has its own label */}
            <div className={styles.columns} aria-hidden="true">
              <span>{columns.lot}</span>
              <span className={styles.scale}>
                {columns.altitude}{" "}
                <span>
                  ({scale} {range})
                </span>
              </span>
              <span>{columns.grade}</span>
              <span>{columns.process}</span>
              <span>{columns.price}</span>
            </div>

            <ul className={styles.list}>
              {lots.map((lot) => (
                <li key={lot.slug} className={styles.lot}>
                  <h3>
                    <a className={styles.name} href={lotPath(locale, lot.slug)}>
                      {lot.name}
                    </a>
                  </h3>
                  <dl className={styles.data}>
                    <div className={styles.altitude}>
                      <dt>{columns.altitude}</dt>
                      <dd>
                        <AltitudeMark altitude={lot.altitude} />
                        {formatAltitude(locale, lot.altitude)}
                      </dd>
                    </div>
                    <div>
                      <dt>{columns.grade}</dt>
                      <dd>{lot.grade}</dd>
                    </div>
                    <div>
                      <dt>{columns.process}</dt>
                      <dd>{processes[lot.process]}</dd>
                    </div>
                    <div className={styles.price}>
                      <dt>{columns.price}</dt>
                      <dd>{formatPrice(locale, lot.pricePerLb)}</dd>
                    </div>
                  </dl>
                  <a className={styles.link} href={samplePath(locale, lot.slug)}>
                    {dict.nav.request}
                    <span className="sr-only">
                      {colon}
                      {lot.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
