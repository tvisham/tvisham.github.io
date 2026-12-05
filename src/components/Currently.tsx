import { currently, type Currently as CurrentlyContent } from "../data/currently";
import styles from "./Currently.module.css";

type CurrentlyProps = {
  items?: Omit<CurrentlyContent, "song">;
};

export function Currently({ items = currently }: CurrentlyProps) {
  return (
    <aside className={styles.note} aria-label="Currently">
      <p className={styles.label}>currently</p>
      <ul className={styles.list}>
        <li>
          <strong>reading</strong> · <cite className={styles.title}>{items.reading}</cite>
          {items.readingBy && <span className={styles.by}> by {items.readingBy}</span>}
        </li>
        <li>
          <strong>watching</strong> · <cite className={styles.title}>{items.watching}</cite>
        </li>
        <li>
          <strong>listening</strong> · <cite className={styles.title}>{items.listening}</cite>
        </li>
      </ul>
    </aside>
  );
}
