import { allPages, type PageKey } from "@/config/pages";
import { site } from "@/config/site";
import { photoCredits } from "@/data/photoCredits";
import { contactPath, locales, pathFor, type Locale } from "@/i18n/locales";
import styles from "./SiteFooter.module.scss";
import { BrandMark } from "@/components/brand-mark/BrandMark";

export function SiteFooter({ locale, page }: { locale: Locale; page?: PageKey }) {
  const { dict } = locales[locale];

  return (
    <footer className={styles.footer} data-theme="dark">
      <div className={`container ${styles.grid}`}>
        <div className="screen-only">
          <p className={styles.name}>
            <BrandMark />
            {site.name}
          </p>
          <p>{dict.footer.contactText}</p>
          <a href={contactPath(locale)} className={styles.link}>
            {dict.footer.contactLink}
          </a>
        </div>

        <nav className="screen-only" aria-label={dict.a11y.footerNav}>
          <ul className={styles.list}>
            {allPages.map((key) => (
              <li key={key}>
                <a
                  href={pathFor(locale, key)}
                  className={styles.link}
                  aria-current={key === page ? "page" : undefined}
                >
                  {dict.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.legal}>
          <p>{dict.footer.statement}</p>
          <p className="screen-only">
            {dict.footer.photos}{" "}
            {photoCredits.map((photo, index) => (
              <span key={photo.url}>
                {index > 0 && ", "}
                <a href={photo.url}>{photo.author}</a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
