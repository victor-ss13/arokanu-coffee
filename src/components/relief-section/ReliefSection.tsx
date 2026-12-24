import { Relief } from "@/components/relief/Relief";
import { reliefCredit } from "@/data/sources";
import { locales, type Locale } from "@/i18n/locales";
import styles from "./ReliefSection.module.scss";

export function ReliefSection({ locale }: { locale: Locale }) {
  const { title, text, above, inside, below, scale, town, label, turnLeft, turnRight } =
    locales[locale].dict.origin.relief;

  return (
    <section className={styles.section} data-theme="dark" aria-labelledby="relief-title">
      <div className={`container ${styles.content}`}>
        <Relief town={town} label={label} turnLeft={turnLeft} turnRight={turnRight} />
        <div>
          <h2 id="relief-title">{title}</h2>
          <p>{text}</p>
          <ul className={styles.legend}>
            <li className={styles.above}>{above}</li>
            <li className={styles.inside}>{inside}</li>
            <li className={styles.below}>{below}</li>
          </ul>
          <p className={styles.note}>{scale}</p>
        </div>
        <p className={`${styles.note} ${styles.credit}`} lang="en">
          {reliefCredit}
        </p>
      </div>
    </section>
  );
}
