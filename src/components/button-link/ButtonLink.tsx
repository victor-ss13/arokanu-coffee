import type { ComponentProps } from "react";
import styles from "./ButtonLink.module.scss";

// Takes everything an <a> takes (href, onClick, aria-current...) plus compact
type ButtonLinkProps = ComponentProps<"a"> & {
  compact?: boolean; // the lower button of the header
};

// The filled button: one per section
export function ButtonLink({ compact = false, ...anchorProps }: ButtonLinkProps) {
  return <a {...anchorProps} className={styles.button} data-compact={compact} />;
}
