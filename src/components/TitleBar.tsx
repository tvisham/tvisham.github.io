import type { ReactNode } from "react";
import styles from "./TitleBar.module.css";

type TitleBarProps = {
  label?: string;
  /** Replaces the centered label, e.g. with a browser URL bar. */
  children?: ReactNode;
};

export function TitleBar({ label, children }: TitleBarProps) {
  return (
    <div className={styles.bar}>
      <span className={styles.dots} aria-hidden="true">
        <span className={`${styles.dot} ${styles.close}`} />
        <span className={`${styles.dot} ${styles.minimize}`} />
        <span className={`${styles.dot} ${styles.zoom}`} />
      </span>
      <div className={styles.center}>
        {children ?? <span className={styles.label}>{label}</span>}
      </div>
    </div>
  );
}
