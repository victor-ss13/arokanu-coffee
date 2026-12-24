"use client";

import styles from "./PrintButton.module.scss";

// Opens the browser's print window, where "Save as PDF" is one of the printers
export function PrintButton({ label }: { label: string }) {
  return (
    <button type="button" className={styles.button} onClick={() => window.print()}>
      {label}
    </button>
  );
}
