import type { CSSProperties } from "react";
import { altitudeScale } from "@/data/lots";
import styles from "./AltitudeMark.module.scss";

// A small line with a tick at the altitude. Decorative: the number is always written beside it
export function AltitudeMark({ altitude }: { altitude: number }) {
  const { min, max } = altitudeScale;

  // Stops the build instead of drawing a false mark
  if (altitude < min || altitude > max) {
    throw new Error(`${altitude} m is outside the altitude scale. Change it in data/lots.ts`);
  }

  const position = `${((altitude - min) / (max - min)) * 100}%`;

  return (
    <span
      className={styles.mark}
      style={{ "--position": position } as CSSProperties}
      aria-hidden="true"
    />
  );
}
