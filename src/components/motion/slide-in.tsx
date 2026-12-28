'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** Content that glides in from its own side as it scrolls into view, or from below on small screens. */
export function SlideIn({ from, className, children }: { from: 'left' | 'right'; className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add({ wide: '(min-width: 768px)', calm: '(prefers-reduced-motion: reduce)', any: 'all' }, (context) => {
      const { wide, calm } = context.conditions as { wide: boolean; calm: boolean };
      if (calm) return;
      gsap.from(ref.current, {
        ...(wide ? { x: from === 'left' ? -56 : 56 } : { y: 28 }),
        opacity: 0,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: ref.current!.parentElement, start: 'top 78%', once: true },
      });
    });
  }, { scope: ref });
  return <div ref={ref} className={className}>{children}</div>;
}
