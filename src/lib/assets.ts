const images = import.meta.glob<string>("../assets/**/*.{jpg,jpeg,png,webp,avif,svg,gif}", {
  eager: true,
  import: "default",
});

/**
 * Resolves a path inside src/assets (e.g. "me.jpg" or "awards/deca.jpg") to its
 * bundled URL, or undefined if the file hasn't been added yet so callers can fall back.
 */
export function asset(path: string): string | undefined {
  return images[`../assets/${path}`];
}

export type Photo = {
  src: string;
  alt: string;
  /** CSS object-position for the cropped preview, e.g. "50% 25%". */
  objectPosition?: string;
};

type PhotoEntry = Omit<Photo, "src"> & { path: string };

/** Builds photo lists from src/assets paths, skipping files that haven't been added yet. */
export function photos(...entries: PhotoEntry[]): Photo[] {
  return entries.flatMap(({ path, ...rest }) => {
    const src = asset(path);
    return src ? [{ src, ...rest }] : [];
  });
}
