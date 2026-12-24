import styles from "./BrandMark.module.scss";

// The symbol of the brand: an A made of a coffee leaf, a stem and a cherry.
// Always beside the name, so screen readers skip it.
export function BrandMark() {
  return (
    <svg className={styles.mark} viewBox="4 3 40 41.5" aria-hidden="true">
      {/* Leaf, with the vein cut out of it */}
      <path d="M4.1 42.3C11.6 33 18.4 23.1 23 12.1A.6.6 0 0 1 24.2 12.7C19.4 23.7 12.6 33.7 5.1 43.1C17.2 38.3 27.5 27.2 28.6 13.9L24.8 4.5C13.5 12.7 6 28.7 4.1 42.3Z" />
      {/* Stem */}
      <path d="M25.4 3C31 16.4 35.9 30.2 38.6 44.5H44C40.3 30.3 35 16.4 29.2 3Z" />
      <circle className={styles.cherry} cx="26.6" cy="35.6" r="4.9" />
    </svg>
  );
}
