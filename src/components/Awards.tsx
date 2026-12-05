import type { CSSProperties } from "react";
import { awards, type Award } from "../data/awards";
import { useInView } from "../hooks/useInView";
import { usePhotoPreview } from "../hooks/usePhotoPreview";
import { isLiveUrl } from "../lib/urls";
import { Icon } from "./Icon";
import { PhotoPreview } from "./PhotoPreview";
import { SectionHeading } from "./SectionHeading";
import styles from "./Awards.module.css";

export function Awards() {
  return (
    <section id="awards" aria-labelledby="awards-heading" className={styles.awards}>
      <div className={styles.heading}>
        <SectionHeading id="awards-heading" highlight size="large">
          awards
        </SectionHeading>
        <p className={styles.count}>{awards.length} notifications</p>
      </div>

      <ul className={styles.stack}>
        {awards.map((award, index) => (
          <Banner key={award.title} award={award} index={index} />
        ))}
      </ul>
    </section>
  );
}

function Banner({ award, index }: { award: Award; index: number }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const preview = usePhotoPreview(`award:${award.title}`, ref);
  const style = { "--delay": `${(index % 3) * 70}ms` } as CSSProperties;
  const link = isLiveUrl(award.url) ? award.url : undefined;
  const images = award.images ?? [];
  const hasPhotos = images.length > 0;

  const content = (
    <>
      <span className={styles.tile} style={{ backgroundColor: award.color }}>
        <Icon name={award.icon} size={22} />
      </span>
      <div className={styles.text}>
        <h3 className={styles.title}>
          {award.title}
          {hasPhotos && <Icon name="camera" size={14} className={styles.cameraHint} />}
        </h3>
        <p className={styles.detail}>{award.detail}</p>
      </div>
      <div className={styles.aside}>
        {award.date && <p className={styles.date}>{award.date}</p>}
        {link && (
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        )}
      </div>
    </>
  );

  const bannerClass = [styles.banner, link && styles.linked, hasPhotos && styles.hasPhoto]
    .filter(Boolean)
    .join(" ");
  const triggerProps = hasPhotos ? preview.triggerProps : {};

  return (
    <li ref={ref} className={styles.item} data-visible={inView} style={style}>
      {link ? (
        <a
          className={bannerClass}
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${award.title} (opens in new tab)`}
          {...triggerProps}
        >
          {content}
        </a>
      ) : hasPhotos ? (
        <div
          className={bannerClass}
          tabIndex={0}
          role="group"
          aria-label={`${award.title}, photo available`}
          {...triggerProps}
        >
          {content}
        </div>
      ) : (
        <div className={bannerClass}>{content}</div>
      )}

      {hasPhotos && (
        <>
          <button
            type="button"
            className={styles.photoButton}
            aria-label={`Show photo for ${award.title}`}
            aria-expanded={preview.isOpen}
            onClick={preview.toggle}
          >
            <Icon name="camera" size={14} />
            photo
          </button>
          {preview.isOpen && (
            <PhotoPreview
              anchorRef={ref}
              images={images}
              placement="end"
              onDismiss={preview.close}
            />
          )}
        </>
      )}
    </li>
  );
}
