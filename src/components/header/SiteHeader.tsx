import { NavMenu } from "@/components/nav-menu/NavMenu";
import { menuPages, type PageKey } from "@/config/pages";
import { site } from "@/config/site";
import { locales, pathFor, type Locale } from "@/i18n/locales";
import styles from "./SiteHeader.module.scss";
import { BrandMark } from "@/components/brand-mark/BrandMark";

export function SiteHeader({ locale, page }: { locale: Locale; page?: PageKey }) {
  const { dict } = locales[locale];
  const linkTo = (key: PageKey) => ({
    href: pathFor(locale, key),
    label: dict.nav[key],
    current: key === page,
  });

  return (
    <header data-theme="dark">
      <div className={styles.notice}>
        <p className="container">{dict.demoNotice}</p>
      </div>
      <div className={styles.bar}>
        <div className={`container ${styles.row}`}>
          <a
            className={styles.wordmark}
            href={pathFor(locale)}
            aria-current={page === "home" ? "page" : undefined}
          >
            <BrandMark />
            {site.name}
          </a>
          <NavMenu
            links={menuPages.map(linkTo)}
            action={linkTo("request")}
            labels={{ nav: dict.a11y.mainNav, toggle: dict.a11y.menu }}
          />
        </div>
      </div>
    </header>
  );
}
