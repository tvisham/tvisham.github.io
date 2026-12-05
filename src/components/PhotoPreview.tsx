import { useLayoutEffect, useState, type RefObject, type SyntheticEvent } from "react";
import { createPortal } from "react-dom";
import { hasNoHover } from "../hooks/usePhotoPreview";
import type { Photo } from "../lib/assets";
import {
  placeAtEnd,
  placeBeside,
  rotatedSize,
  rowHeight,
  type Point,
} from "../lib/previewPlacement";
import styles from "./PhotoPreview.module.css";

const PHOTO_HEIGHT = 200;
const PADDING = 8;
const GAP = 8;
const TILT = -2;
const EDGE = 8;
const OVERLAY_MARGIN = 16;

type Layout = { photoHeight: number; position: Point | null };

type PhotoPreviewProps = {
  anchorRef: RefObject<HTMLElement>;
  /** Shown side by side, all at the same height. */
  images: Photo[];
  /** "beside": right or left of the anchor, else below. "end": above or below its right end. */
  placement?: "beside" | "end";
  /** Closes the preview; used by the touch-screen overlay's backdrop. */
  onDismiss: () => void;
};

/**
 * Floating photo panel rendered into <body> with fixed positioning, so it isn't clipped by
 * rounded windows or offset by blurred banners. On touch screens it's a centered overlay.
 */
export function PhotoPreview({
  anchorRef,
  images,
  placement = "beside",
  onDismiss,
}: PhotoPreviewProps) {
  const [overlay] = useState(hasNoHover);
  const [aspects, setAspects] = useState<(number | undefined)[]>(() => images.map(() => undefined));
  const [layout, setLayout] = useState<Layout | null>(null);

  const recordAspect = (index: number) => (event: SyntheticEvent<HTMLImageElement>) => {
    const { naturalWidth, naturalHeight } = event.currentTarget;
    const aspect = naturalWidth && naturalHeight ? naturalWidth / naturalHeight : 4 / 5;
    setAspects((current) => current.map((value, i) => (i === index ? aspect : value)));
  };

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const loaded = aspects.filter((aspect): aspect is number => aspect !== undefined);
    if (!anchor || loaded.length < aspects.length) return;

    const update = () => {
      const viewport = {
        width: document.documentElement.clientWidth || window.innerWidth,
        height: window.innerHeight,
      };
      const maxWidth = viewport.width - 2 * (overlay ? OVERLAY_MARGIN : EDGE) - 16;
      const photoHeight = rowHeight(loaded, maxWidth, {
        maxHeight: PHOTO_HEIGHT,
        gap: GAP,
        padding: PADDING,
      });
      if (overlay) {
        setLayout({ photoHeight, position: null });
        return;
      }

      const panel = {
        width:
          loaded.reduce((sum, aspect) => sum + aspect * photoHeight, 0) +
          GAP * (loaded.length - 1) +
          PADDING * 2,
        height: photoHeight + PADDING * 2,
      };
      const tilted = rotatedSize(panel, TILT);
      const place = placement === "end" ? placeAtEnd : placeBeside;
      const corner = place(anchor.getBoundingClientRect(), tilted, viewport);
      // The tilt grows the box evenly on every side; shift so the tilted box lands at `corner`.
      setLayout({
        photoHeight,
        position: {
          top: corner.top + (tilted.height - panel.height) / 2,
          left: corner.left + (tilted.width - panel.width) / 2,
        },
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [aspects, anchorRef, overlay, placement]);

  const panel = (
    <div
      className={styles.panel}
      data-photo-preview=""
      data-ready={layout ? "" : undefined}
      style={layout?.position ?? undefined}
    >
      {images.map((image, index) => {
        const aspect = aspects[index];
        const height = layout?.photoHeight ?? PHOTO_HEIGHT;
        return (
          <img
            key={image.src}
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onLoad={recordAspect(index)}
            onError={recordAspect(index)}
            style={{
              height,
              width: aspect ? aspect * height : undefined,
              objectPosition: image.objectPosition,
            }}
          />
        );
      })}
    </div>
  );

  return createPortal(
    overlay ? (
      <div className={styles.backdrop} data-photo-preview="" onClick={onDismiss}>
        {panel}
      </div>
    ) : (
      panel
    ),
    document.body,
  );
}
