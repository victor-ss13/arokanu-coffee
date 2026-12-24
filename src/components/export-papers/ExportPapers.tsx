import { SourceLinks } from "@/components/source-links/SourceLinks";
import type { SourceKey } from "@/data/sources";
import type { Dictionary } from "@/i18n/en";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./ExportPapers.module.scss";

type PaperKey = keyof Dictionary["quality"]["documents"]["list"];

// In the order of the page. The texts are in the dictionary, under the same names
const papers: { key: PaperKey; source: SourceKey }[] = [
  { key: "inspection", source: "cic" },
  { key: "license", source: "customs" },
  { key: "originCertificate", source: "ico" },
  { key: "phytosanitary", source: "quarantine" },
  { key: "customs", source: "customs" },
];

export function ExportPapers({ locale }: { locale: Locale }) {
  const { documents, port } = locales[locale].dict.quality;

  return (
    <div className={styles.section}>
      <div className={`container ${styles.content}`}>
        <section aria-labelledby="papers-title">
          <h2 id="papers-title">{documents.title}</h2>
          <ul className={styles.papers}>
            {papers.map(({ key, source }) => (
              <li key={key}>
                <h3>{documents.list[key].name}</h3>
                <p>{documents.list[key].text}</p>
                <p className={styles.note}>
                  <SourceLinks locale={locale} keys={[source]} />
                </p>
              </li>
            ))}
          </ul>
          <p className={styles.note}>{documents.note}</p>
        </section>

        <section className={styles.port} aria-labelledby="port-title">
          <h2 id="port-title">{port.title}</h2>
          <p>
            <strong>{port.value}</strong> {port.text}
          </p>
          <p className={styles.note}>
            <SourceLinks locale={locale} keys={["lae"]} />
          </p>
        </section>
      </div>
    </div>
  );
}
