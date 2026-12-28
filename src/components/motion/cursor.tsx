'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';

/** Places that use the normal system cursor: the text cursor in fields and the hand in the header. */
const NATIVE = 'input, textarea, header a, header button';

/**
 * A dot that tracks the mouse exactly and a ring that trails it. The ring grows over
 * links, and shows a word over anything with data-cursor="...". Touch screens and
 * reduced motion keep the normal cursor.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const root = document.documentElement;
      const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
      const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });
      let hoverState = '';
      let shown = false;
      let last = { x: 0, y: 0 };
      let queued = 0;

      const setState = (state: string) => { ring.current!.dataset.state = state; };
      const setShown = (on: boolean, native = false) => {
        shown = on;
        dot.current!.style.opacity = on && !native ? '1' : '0';
        ring.current!.style.opacity = on && !native ? '1' : '0';
      };
      const move = (e: PointerEvent) => {
        if (e.pointerType !== 'mouse') return;
        if (!shown) {
          root.classList.add('has-cursor');
          gsap.set(ring.current, { x: e.clientX, y: e.clientY });
          setShown(true, Boolean((e.target as Element).closest?.(NATIVE)));
        }
        last = { x: e.clientX, y: e.clientY };
        gsap.set(dot.current, last);
        ringX(e.clientX);
        ringY(e.clientY);
      };
      const read = (el: Element) => {
        const text = el.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? '';
        label.current!.textContent = text;
        hoverState = text ? 'label' : el.closest('a, button, summary, label') ? 'link' : '';
        setState(hoverState);
        if (shown) setShown(true, Boolean(el.closest(NATIVE)));
      };
      const over = (e: PointerEvent) => read(e.target as Element);
      // The page moves under a still mouse while scrolling, so look again
      const scroll = () => {
        if (!shown || queued) return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          const el = document.elementFromPoint(last.x, last.y);
          if (el) read(el);
        });
      };
      const down = () => setState('down');
      const up = () => setState(hoverState);
      const leave = () => setShown(false);

      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerover', over);
      window.addEventListener('scroll', scroll, { passive: true });
      window.addEventListener('pointerdown', down);
      window.addEventListener('pointerup', up);
      root.addEventListener('pointerleave', leave);
      return () => {
        root.classList.remove('has-cursor');
        window.removeEventListener('pointermove', move);
        document.removeEventListener('pointerover', over);
        cancelAnimationFrame(queued);
        window.removeEventListener('scroll', scroll);
        window.removeEventListener('pointerdown', down);
        window.removeEventListener('pointerup', up);
        root.removeEventListener('pointerleave', leave);
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring"><span ref={label} /></div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
