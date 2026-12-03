import { useEffect } from 'react';
import type { RefObject } from 'react';

/* vertical mouse wheel → horizontal scroll of `ref`, from anywhere on the page.
   Native non-passive listener so we can preventDefault; sets scrollLeft directly (no rAF). */
export function useHorizontalWheel(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const handler = (e: WheelEvent) => {
      const el = ref.current;
      if (!el) return;
      if (e.ctrlKey || e.metaKey) return; // pinch-zoom
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; // horizontal swipe: browser handles it
      if (document.querySelector('[aria-modal="true"]')) return; // a modal is open: leave the page behind it alone

      const delta =
        e.deltaMode === 1 ? e.deltaY * 16 :
        e.deltaMode === 2 ? e.deltaY * el.clientWidth :
        e.deltaY;

      const max = el.scrollWidth - el.clientWidth;
      if (delta > 0 ? el.scrollLeft >= max - 1 : el.scrollLeft <= 0) return; // at the end: let the page scroll

      el.scrollLeft += delta;
      e.preventDefault();
    };
    window.addEventListener('wheel', handler, { passive: false });
    return () => window.removeEventListener('wheel', handler);
  }, [ref]);
}
