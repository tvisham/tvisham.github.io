import {
  useCallback,
  useEffect,
  useSyncExternalStore,
  type FocusEvent,
  type PointerEvent,
  type RefObject,
} from "react";

// One preview open at a time across the whole page.
let openId: string | null = null;
const listeners = new Set<() => void>();

function setOpenId(id: string | null) {
  if (openId === id) return;
  openId = id;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function isFocusVisible(element: Element) {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
}

export const hasNoHover = () =>
  typeof window.matchMedia === "function" && window.matchMedia("(hover: none)").matches;

/**
 * Open state for a photo preview owned by `ownerRef`. Escape or a pointer press
 * outside the owner and the preview closes it; opening one preview closes any other.
 */
export function usePhotoPreview(id: string, ownerRef: RefObject<HTMLElement>) {
  const isOpen = useSyncExternalStore(
    subscribe,
    () => openId === id,
    () => false,
  );

  const open = useCallback(() => setOpenId(id), [id]);
  const close = useCallback(() => {
    if (openId === id) setOpenId(null);
  }, [id]);
  const toggle = useCallback(() => setOpenId(openId === id ? null : id), [id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const onPointerDown = (event: globalThis.PointerEvent) => {
      const target = event.target as Element;
      // The preview handles its own presses (the touch overlay closes on its backdrop's click).
      if (target.closest?.("[data-photo-preview]")) return;
      if (!ownerRef.current?.contains(target)) close();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen, close, ownerRef]);

  useEffect(() => close, [close]);

  /** Hover and keyboard-focus handlers for the element that reveals the preview. */
  const triggerProps = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === "mouse") open();
    },
    onPointerLeave: (event: PointerEvent) => {
      if (event.pointerType === "mouse") close();
    },
    onFocus: (event: FocusEvent) => {
      if (event.target === event.currentTarget && isFocusVisible(event.currentTarget)) open();
    },
    onBlur: close,
  };

  return { isOpen, open, close, toggle, triggerProps };
}
