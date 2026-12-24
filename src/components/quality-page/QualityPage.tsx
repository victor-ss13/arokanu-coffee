import { GradeGuide } from "@/components/grade-guide/GradeGuide";
import { PageShell } from "@/components/page-shell/PageShell";
import { sacksPhoto } from "@/data/photos";
import { locales, type Locale } from "@/i18n/locales";
import { imageSrc, imageSrcSet } from "@/lib/images";
import styles from "./QualityPage.module.scss";
import { BagMark } from "@/components/bag-mark/BagMark";
import { ClosingSection } from "@/components/closing-section/ClosingSection";
import { ExportPapers } from "@/components/export-papers/ExportPapers";

export function QualityPage({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, text, photoAlt } = dict.quality;

  return (
    <PageShell locale={locale} page="quality">
      <div className={styles.opening} data-theme="dark">
        <div className="container">
          <div className={styles.content}>
            <h1>{title}</h1>
            <p>{text}</p>
          </div>
        </div>
        <figure className={styles.photo}>
          {/* On the first screen, so it does not wait for the scroll */}
          <img
            src={imageSrc(sacksPhoto.file, 1200)}
            srcSet={imageSrcSet(sacksPhoto.file, sacksPhoto.widths)}
            sizes="(min-width: 1024px) 42vw, 100vw"
            width={sacksPhoto.width}
            height={sacksPhoto.height}
            alt={photoAlt}
            fetchPriority="high"
          />
          <figcaption>{dict.illustrativeImage}</figcaption>
        </figure>
      </div>
      <GradeGuide locale={locale} />
      <BagMark locale={locale} />
      <ExportPapers locale={locale} />
      <ClosingSection locale={locale} />
    </PageShell>
  );
}
