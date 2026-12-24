import { PageShell } from "@/components/page-shell/PageShell";
import { RegionFacts } from "@/components/region-facts/RegionFacts";
import { branchPhoto } from "@/data/photos";
import { locales, type Locale } from "@/i18n/locales";
import { imageSrc, imageSrcSet } from "@/lib/images";
import styles from "./OriginPage.module.scss";
import { ReliefSection } from "@/components/relief-section/ReliefSection";
import { ClosingSection } from "@/components/closing-section/ClosingSection";
import { ProcessComparison } from "@/components/process-comparison/ProcessComparison";

export function OriginPage({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, text, photoAlt } = dict.origin;

  return (
    <PageShell locale={locale} page="origin">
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
            src={imageSrc(branchPhoto.file, 1200)}
            srcSet={imageSrcSet(branchPhoto.file, branchPhoto.widths)}
            sizes="(min-width: 1024px) max(42vw, 660px), max(100vw, 450px)"
            width={branchPhoto.width}
            height={branchPhoto.height}
            alt={photoAlt}
            fetchPriority="high"
          />
          <figcaption>{dict.illustrativeImage}</figcaption>
        </figure>
      </div>
      <RegionFacts locale={locale} />
      <ReliefSection locale={locale} />
      <ProcessComparison locale={locale} />
      <ClosingSection locale={locale} />
    </PageShell>
  );
}
