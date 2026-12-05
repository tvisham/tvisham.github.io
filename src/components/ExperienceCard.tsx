import { useRef, type ReactNode } from "react";
import type { ExperienceEntry } from "../data/experience";
import type { Photo } from "../lib/assets";
import { hasNoHover, usePhotoPreview } from "../hooks/usePhotoPreview";
import { Icon } from "./Icon";
import { PhotoPreview } from "./PhotoPreview";
import styles from "./ExperienceCard.module.css";

export function ExperienceCard({ entry }: { entry: ExperienceEntry }) {
  const { org, role, dates, place, bio, images = [] } = entry;
  const hasPhotos = images.length > 0;

  const details = (
    <>
      <h3 className={styles.org}>
        {org}
        {hasPhotos && <Icon name="camera" size={14} className={styles.cameraHint} />}
      </h3>
      <p className={styles.meta}>
        {role} · {dates} · {place}
      </p>
      <p className={styles.bio}>{bio}</p>
    </>
  );

  if (!hasPhotos) {
    return <div className={styles.card}>{details}</div>;
  }

  return (
    <PhotoCard
      id={`experience:${org}`}
      label={`${org} experience, photo available`}
      images={images}
    >
      {details}
    </PhotoCard>
  );
}

type PhotoCardProps = {
  id: string;
  label: string;
  images: Photo[];
  children: ReactNode;
};

function PhotoCard({ id, label, images, children }: PhotoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { isOpen, close, toggle, triggerProps } = usePhotoPreview(id, cardRef);

  return (
    <div
      ref={cardRef}
      className={`${styles.card} ${styles.hasPhoto}`}
      tabIndex={0}
      role="group"
      aria-label={label}
      {...triggerProps}
      onClick={() => hasNoHover() && toggle()}
    >
      {children}
      {isOpen && <PhotoPreview anchorRef={cardRef} images={images} onDismiss={close} />}
    </div>
  );
}
