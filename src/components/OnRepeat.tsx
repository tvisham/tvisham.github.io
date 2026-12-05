import { currently, type Song } from "../data/currently";
import { isLiveUrl } from "../lib/urls";
import { Picture } from "./Picture";
import styles from "./OnRepeat.module.css";

export function OnRepeat({ song = currently.song }: { song?: Song }) {
  const content = (
    <>
      <Picture
        src={song.albumArt}
        alt={`Album art for ${song.title}`}
        placeholder="album art"
        className={styles.art}
      />
      <div className={styles.details}>
        <p className={styles.label}>on repeat</p>
        <p className={styles.title}>{song.title}</p>
        <p className={styles.artist}>{song.artist}</p>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.track}>
            <span className={styles.fill} />
          </span>
          <span className={styles.times}>
            <span>1:24</span>
            <span>-2:01</span>
          </span>
        </div>
      </div>
    </>
  );

  return (
    <aside className={styles.widget} aria-label="On repeat">
      {isLiveUrl(song.url) ? (
        <a
          className={`${styles.card} ${styles.linked}`}
          href={song.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`On repeat: ${song.title} by ${song.artist}`}
        >
          {content}
        </a>
      ) : (
        <div className={styles.card}>{content}</div>
      )}
    </aside>
  );
}
