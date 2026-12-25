import { lots, orderSizes, priceFor } from "@/data/lots";
import { locales, lotPath, samplePath, type Locale } from "@/i18n/locales";
import { formatAltitude, formatOrderSize, formatPrice } from "@/lib/format";
import styles from "./PricePanel.module.scss";

export function PricePanel({ locale }: { locale: Locale }) {
  const { dict, colon } = locales[locale];
  const { pricesTitle, exampleData, columns, processes, bagNote } = dict.lots;

  return (
    <section className={styles.prices} aria-labelledby="prices-title">
      <div className="container">
        <div className={styles.panel}>
          <div className={styles.heading}>
            <h2 id="prices-title">{pricesTitle}</h2>
            <p>{exampleData}</p>
          </div>

          <div className={styles.table}>
            {/* Hidden from screen readers: each price below has its own label */}
            <div className={styles.columns} aria-hidden="true">
              <span>{columns.lot}</span>
              {orderSizes.map((size) => (
                <span key={size.from}>{formatOrderSize(dict.lots, size)}</span>
              ))}
            </div>

            <ul className={styles.list}>
              {lots.map((lot) => (
                <li key={lot.slug} className={styles.lot}>
                  <div>
                    <h3>
                      <a className={styles.name} href={lotPath(locale, lot.slug)}>
                        {lot.name}
                      </a>
                    </h3>
                    <p className={styles.facts}>
                      {formatAltitude(locale, lot.altitude)}, {columns.grade} {lot.grade},{" "}
                      {processes[lot.process]}
                    </p>
                  </div>
                  <dl className={styles.sizes}>
                    {orderSizes.map((size) => (
                      <div key={size.from}>
                        <dt>{formatOrderSize(dict.lots, size)}</dt>
                        <dd>{formatPrice(locale, priceFor(lot, size))}</dd>
                      </div>
                    ))}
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

          <p className={styles.note}>{bagNote}</p>
        </div>
      </div>
    </section>
  );
}
