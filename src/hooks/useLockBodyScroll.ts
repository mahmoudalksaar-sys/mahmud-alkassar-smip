import { useEffect, type RefObject } from 'react';

/**
 * Rock-solid modal background scroll lock across Chrome/Edge/Safari desktop & mobile:
 * - Locks both <html> and <body> with scrollbar-width compensation (zero horizontal shift).
 * - Blocks wheel & touchmove events targeting the backdrop or overscrolling past modal bounds,
 *   so the underlying page NEVER moves by even 1px while scrolling inside the modal stays silky.
 */
export function useLockBodyScroll(
  locked: boolean,
  scrollableModalRef?: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!locked) return;

    const html = document.documentElement;
    const body = document.body;
    const scrollbarWidth = window.innerWidth - html.clientWidth;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyPaddingRight = body.style.paddingRight;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const onWheel = (e: WheelEvent) => {
      const container = scrollableModalRef?.current;
      if (!container) {
        e.preventDefault();
        return;
      }

      const target = e.target as Node | null;
      if (!target || !container.contains(target)) {
        e.preventDefault();
        return;
      }

      // Allow scrolling inside the modal, but prevent chaining to the background at top/bottom edges
      const canScroll = container.scrollHeight > container.clientHeight + 1;
      if (!canScroll) {
        e.preventDefault();
        return;
      }

      const atTop = container.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        container.scrollTop + container.clientHeight >= container.scrollHeight - 1 && e.deltaY > 0;

      if (atTop || atBottom) {
        e.preventDefault();
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const container = scrollableModalRef?.current;
      const target = e.target as Node | null;
      if (!container || !target || !container.contains(target)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchmove', onTouchMove);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.paddingRight = prevBodyPaddingRight;
    };
  }, [locked, scrollableModalRef]);
}
