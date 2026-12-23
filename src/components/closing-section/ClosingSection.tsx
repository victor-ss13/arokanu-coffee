import { ButtonLink } from "@/components/button-link/ButtonLink";
import { LoopVideo } from "@/components/loop-video/LoopVideo";
import { locales, pathFor, type Locale } from "@/i18n/locales";
import styles from "./ClosingSection.module.scss";

export function ClosingSection({ locale }: { locale: Locale }) {
  const { dict } = locales[locale];
  const { title, text, videoAlt, playVideo, pauseVideo } = dict.closing;

  return (
    <section className={styles.closing} data-theme="dark" aria-labelledby="closing-title">
      <figure className={styles.video}>
        <LoopVideo
          src="/videos/coffee-pour.mp4"
          poster="/videos/coffee-pour.webp"
          alt={videoAlt}
          playLabel={playVideo}
          pauseLabel={pauseVideo}
        />
        <figcaption>{dict.illustrativeVideo}</figcaption>
      </figure>

      <div className="container">
        <div className={styles.content}>
          <h2 id="closing-title">{title}</h2>
          <p>{text}</p>
          <ButtonLink href={pathFor(locale, "request")}>{dict.nav.request}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
