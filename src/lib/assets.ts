const images = import.meta.glob<string>("../assets/**/*.{jpg,jpeg,png,webp,avif,svg}", {
  eager: true,
  import: "default",
});

/**
 * Resolves a file in src/assets (or a subfolder of it) to its bundled URL, or
 * undefined if the file hasn't been added yet so callers can fall back.
 */
export function asset(fileName: string, folder?: string): string | undefined {
  const path = folder ? `${folder}/${fileName}` : fileName;
  return images[`../assets/${path}`];
}
