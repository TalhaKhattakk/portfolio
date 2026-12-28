'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** Pulls its content gently towards the mouse. */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add('(hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
      const move = (e: PointerEvent) => {
        // Measured from where the element rests, so it does not chase its own movement
        const box = el.getBoundingClientRect();
        x((e.clientX - box.left - box.width / 2 + Number(gsap.getProperty(el, 'x'))) * 0.22);
        y((e.clientY - box.top - box.height / 2 + Number(gsap.getProperty(el, 'y'))) * 0.22);
      };
      const leave = () => { x(0); y(0); };
      el.addEventListener('pointermove', move, { passive: true });
      el.addEventListener('pointerleave', leave);
      return () => {
        el.removeEventListener('pointermove', move);
        el.removeEventListener('pointerleave', leave);
      };
    });
  }, { scope: ref });
  return <span ref={ref} className="inline-block">{children}</span>;
}
