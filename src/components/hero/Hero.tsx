import { ButtonLink } from "@/components/button-link/ButtonLink";
import { HeroPicture } from "@/components/hero-picture/HeroPicture";
import { heroPhoto } from "@/data/photos";
import { locales, pathFor, type Locale } from "@/i18n/locales";
import styles from "./Hero.module.scss";
import { AltitudeMeter } from "@/components/altitude-meter/AltitudeMeter";

export function Hero({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, text, viewLots, photoAlt, meter } = dict.home;

  return (
    <section className={styles.hero} data-theme="dark">
      <div className={styles.photo}>
        <HeroPicture
          photo={heroPhoto}
          alt={photoAlt}
          sizes="(min-width: 1440px) 100vw, (min-width: 1024px) 1440px, 1024px"
        />
      </div>

      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <h1>{title}</h1>
          <p>{text}</p>
          <div className={styles.actions}>
            <ButtonLink href={pathFor(locale, "request")}>{dict.nav.request}</ButtonLink>
            <a href={pathFor(locale, "coffees")} className={styles.link}>
              {viewLots}
            </a>
          </div>
        </div>
        <div className={styles.meter}>
          <AltitudeMeter top={meter.farms} bottom={meter.port} />
        </div>
        <p className={styles.caption}>{dict.illustrativeImage}</p>
      </div>
    </section>
  );
}
