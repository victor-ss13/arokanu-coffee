import { FactList } from "@/components/fact-list/FactList";
import { SourceLinks } from "@/components/source-links/SourceLinks";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./BagMark.module.scss";

// The box printed on every export bag, then the rules for what is inside
export function BagMark({ locale }: { locale: Locale }) {
  const { mark, facts } = locales[locale].dict.quality;

  return (
    <section className={styles.section} aria-labelledby="mark-title">
      <div className="container">
        <div className={styles.panel}>
          <h2 id="mark-title">{mark.title}</h2>
          <p>{mark.text}</p>
          {/* Only the drawing: the list below says the same in words */}
          <div className={styles.box} aria-hidden="true">
            {mark.parts.map(({ digits }) => (
              <span key={digits}>{digits}</span>
            ))}
          </div>
          <ol className={styles.parts}>
            {mark.parts.map(({ name, text }) => (
              <li key={name}>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <p className={styles.note}>
            {mark.note} <SourceLinks locale={locale} keys={["cic", "ico"]} />
          </p>
        </div>
        <FactList
          locale={locale}
          facts={[
            { ...facts.moisture, sources: ["cic"] },
            { ...facts.bag, sources: ["cic"] },
            { ...facts.container, sources: ["cic"] },
          ]}
        />
      </div>
    </section>
  );
}
