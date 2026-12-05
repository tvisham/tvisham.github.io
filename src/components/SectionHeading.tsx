import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  id: string;
  children: string;
  highlight?: boolean;
  size?: "regular" | "large";
};

export function SectionHeading({
  id,
  children,
  highlight = false,
  size = "regular",
}: SectionHeadingProps) {
  return (
    <h2 id={id} className={`${styles.heading} ${styles[size]}`}>
      {highlight ? (
        <span className={styles.highlighted}>
          <mark className={styles.mark}>{children}</mark>
          <span className={styles.period}>.</span>
        </span>
      ) : (
        <>
          {children}
          <span className={styles.period}>.</span>
        </>
      )}
    </h2>
  );
}
