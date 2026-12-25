import { allLocales, locales, type Locale, type PathIn } from "@/i18n/locales";
import styles from "./LanguageSwitcher.module.scss";

type LanguageSwitcherProps = { locale: Locale; label: string; pathIn: PathIn };

// Opens the same page in another language. No JavaScript: <details> opens by itself and each
// language is a plain link
export function LanguageSwitcher({ locale, label, pathIn }: LanguageSwitcherProps) {
  if (allLocales.length < 2) return null;

  return (
    <details className={`${styles.root} screen-only`}>
      <summary className={styles.current}>
        {/* The accessible name contains the visible code (WCAG 2.5.3) */}
        <span className="sr-only">{label} </span>
        {locale.toUpperCase()}
      </summary>
      <ul className={styles.list}>
        {allLocales.map((code) => (
          <li key={code}>
            <a
              className={styles.option}
              href={pathIn(code)}
              lang={locales[code].htmlLang} // read in its own language
              hrefLang={locales[code].htmlLang}
              aria-current={code === locale ? "page" : undefined}
            >
              {locales[code].name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
