import { SourceLinks } from "@/components/source-links/SourceLinks";
import { dryingPhotos } from "@/data/photos";
import { locales, type Locale } from "@/i18n/locales";
import { imageSrc, imageSrcSet } from "@/lib/images";
import styles from "./ProcessComparison.module.scss";

// The two processes side by side. A step of one stands beside the same step of the other
export function ProcessComparison({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, note, ...processes } = dict.origin.processes;

  return (
    <section className="section" aria-labelledby="processes-title">
      <div className="container">
        <h2 id="processes-title" className={styles.title}>
          {title}
        </h2>
        <div className={styles.columns}>
          {(["washed", "natural"] as const).map((key) => {
            const photo = dryingPhotos[key];
            const { name, steps } = processes[key];
            return (
              <article key={key} className={key === "natural" ? styles.natural : undefined}>
                <figure>
                  <img
                    src={imageSrc(photo.file, 1200)}
                    srcSet={imageSrcSet(photo.file, photo.widths)}
                    sizes="(min-width: 1440px) 616px, (min-width: 1024px) 45vw, 100vw"
                    width={photo.width}
                    height={photo.height}
                    alt={dict.lotSheet.processes[key].photoAlt}
                    loading="lazy"
                  />
                  <figcaption>{dict.illustrativeImage}</figcaption>
                </figure>
                <h3>{name}</h3>
                <ol>
                  {steps.map((step) => (
                    <li key={step.name}>
                      <h4>{step.name}</h4>
                      <p>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </article>
            );
          })}
        </div>
        <p className={styles.note}>
          {note} <SourceLinks locale={locale} keys={["arokara", "ift", "fao"]} />
        </p>
      </div>
    </section>
  );
}
