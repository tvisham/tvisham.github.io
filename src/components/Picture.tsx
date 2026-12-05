import styles from "./Picture.module.css";

type PictureProps = {
  src?: string;
  alt: string;
  /** Text shown inside the placeholder while the image is missing. */
  placeholder?: string;
  className?: string;
  eager?: boolean;
  /** Static image used instead of `src` when the visitor prefers reduced motion. */
  still?: string;
};

export function Picture({ src, alt, placeholder, className, eager = false, still }: PictureProps) {
  const classes = [styles.frame, className].filter(Boolean).join(" ");

  if (!src) {
    return (
      <div className={`${classes} ${styles.placeholder}`} role="img" aria-label={alt}>
        <span aria-hidden="true">{placeholder ?? alt}</span>
      </div>
    );
  }

  const image = (
    <img
      className={`${classes} ${styles.image}`}
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );

  if (!still) return image;

  return (
    <picture className={styles.picture}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={still} />
      {image}
    </picture>
  );
}
