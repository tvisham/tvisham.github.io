import styles from "./Picture.module.css";

type PictureProps = {
  src?: string;
  alt: string;
  /** Text shown inside the placeholder while the image is missing. */
  placeholder?: string;
  className?: string;
  eager?: boolean;
};

export function Picture({ src, alt, placeholder, className, eager = false }: PictureProps) {
  const classes = [styles.frame, className].filter(Boolean).join(" ");

  if (!src) {
    return (
      <div className={`${classes} ${styles.placeholder}`} role="img" aria-label={alt}>
        <span aria-hidden="true">{placeholder ?? alt}</span>
      </div>
    );
  }

  return (
    <img
      className={`${classes} ${styles.image}`}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
