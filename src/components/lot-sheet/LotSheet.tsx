import { AltitudeMark } from "@/components/altitude-mark/AltitudeMark";
import { ButtonLink } from "@/components/button-link/ButtonLink";
import { PageShell } from "@/components/page-shell/PageShell";
import { PrintButton } from "@/components/print-button/PrintButton";
import { altitudeScale, orderSizes, priceFor, type Lot } from "@/data/lots";
import { dryingPhotos } from "@/data/photos";
import { locales, lotPath, pathFor, samplePath, type Locale } from "@/i18n/locales";
import { formatAltitude, formatNumber, formatOrderSize, formatPrice } from "@/lib/format";
import { imageSrc, imageSrcSet } from "@/lib/images";
import styles from "./LotSheet.module.scss";

export function LotSheet({ locale, lot }: { locale: Locale; lot: Lot }) {
  const { dict } = locales[locale];
  const { exampleData, columns, scale, processes, pricesTitle, orderSize, bagNote } = dict.lots;
  const { back, region, print } = dict.lotSheet;
  const process = dict.lotSheet.processes[lot.process];
  const photo = dryingPhotos[lot.process];
  // The photo fills a tall box, so its height decides the width it is drawn at
  const ratio = photo.width / photo.height;
  const range = `${formatNumber(locale, altitudeScale.min)}–${formatAltitude(locale, altitudeScale.max)}`;

  return (
    <PageShell locale={locale} pathIn={(each) => lotPath(each, lot.slug)}>
      <article className={styles.sheet}>
        <div className="container">
          <div className={styles.content}>
            <a className={`${styles.back} screen-only`} href={pathFor(locale, "coffees")}>
              {back}
            </a>
            <h1>{lot.name}</h1>
            <p className={styles.example}>{exampleData}</p>

            <dl className={styles.facts}>
              <div className={styles.altitude}>
                <dt>
                  {columns.altitude}{" "}
                  <span>
                    ({scale} {range})
                  </span>
                </dt>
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
                <dt>{region.label}</dt>
                <dd>{region.value}</dd>
              </div>
              <div>
                <dt>{columns.process}</dt>
                <dd>{processes[lot.process]}</dd>
                <dd className={styles.text}>{process.text}</dd>
              </div>
            </dl>

            <h2 id="prices-title">{pricesTitle}</h2>
            <table className={styles.prices} aria-labelledby="prices-title">
              <thead>
                <tr>
                  <th scope="col">{orderSize}</th>
                  <th scope="col">{columns.price}</th>
                </tr>
              </thead>
              <tbody>
                {orderSizes.map((size) => (
                  <tr key={size.from}>
                    <th scope="row">{formatOrderSize(dict.lots, size)}</th>
                    <td>{formatPrice(locale, priceFor(lot, size))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.note}>{bagNote}</p>

            <div className={`${styles.actions} screen-only`}>
              <ButtonLink href={samplePath(locale, lot.slug)}>{dict.nav.request}</ButtonLink>
              <PrintButton label={print} />
            </div>
          </div>
        </div>

        <figure className={`${styles.photo} screen-only`}>
          <img
            src={imageSrc(photo.file, 1200)}
            srcSet={imageSrcSet(photo.file, photo.widths)}
            sizes={`(min-width: 1024px) max(38vw, ${Math.round(900 * ratio)}px), max(100vw, ${Math.round(380 * ratio)}px)`}
            width={photo.width}
            height={photo.height}
            alt={process.photoAlt}
          />
          <figcaption>{dict.illustrativeImage}</figcaption>
        </figure>
      </article>
    </PageShell>
  );
}
