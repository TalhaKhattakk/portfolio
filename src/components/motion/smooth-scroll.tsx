'use client';

import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { gsap, MOTION_OK, ScrollTrigger } from '@/lib/gsap';

/** One loop drives both Lenis and every GSAP scroll effect, so they never drift apart. */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const l = new Lenis({ lerp: 0.1, anchors: true });
      const tick = (time: number) => l.raf(time * 1000);
      lenis.current = l;
      l.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      return () => {
        gsap.ticker.remove(tick);
        l.destroy();
        lenis.current = null;
      };
    });
    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!window.location.hash) lenis.current?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return null;
}
