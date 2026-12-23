import styles from "./AltitudeMeter.module.scss";

type MeterEnd = { place: string; altitude: string };

type AltitudeMeterProps = {
  top: MeterEnd;
  bottom: MeterEnd;
};

// A vertical line with a place and its altitude at each end
export function AltitudeMeter({ top, bottom }: AltitudeMeterProps) {
  return (
    <dl className={styles.meter}>
      {[top, bottom].map((end) => (
        <div key={end.place}>
          <dt className={styles.place}>{end.place}</dt>
          <dd className={styles.altitude}>{end.altitude}</dd>
        </div>
      ))}
    </dl>
  );
}
