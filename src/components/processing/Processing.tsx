import { beansPhoto } from "@/data/photos";
import { locales, type Locale } from "@/i18n/locales";
import { imageSrc, imageSrcSet } from "@/lib/images";
import styles from "./Processing.module.scss";
import { GreenBean } from "@/components/green-bean/GreenBean";

export function Processing({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, process, steps, photoAlt, turnBean } = dict.processing;

  return (
    <section className={styles.processing} aria-labelledby="processing-title">
      <figure className={styles.photo}>
        {/* Far below the first screen, so it loads only when the visitor gets near it */}
        <img
          src={imageSrc(beansPhoto.file, 1200)}
          srcSet={imageSrcSet(beansPhoto.file, beansPhoto.widths)}
          sizes="(min-width: 1440px) 66vw, (min-width: 1024px) 943px, (min-width: 453px) 100vw, 453px"
          width={beansPhoto.width}
          height={beansPhoto.height}
          alt={photoAlt}
          loading="lazy"
        />
        <figcaption>{dict.illustrativeImage}</figcaption>
      </figure>

      <div className="container">
        <div className={styles.block}>
          <h2 id="processing-title">{title}</h2>
          <p id="processing-name">{process}</p>
          <div className={styles.row}>
            <ol className={styles.steps} aria-labelledby="processing-name">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <GreenBean label={turnBean} caption={dict.illustrativeModel} />
          </div>
        </div>
      </div>
    </section>
  );
}
