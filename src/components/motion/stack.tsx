'use client';

import { Children, useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';

/** On wide screens each panel sticks, and shrinks back as the next one slides over it. */
export function Stack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
      panels.slice(0, -1).forEach((panel, i) => {
        gsap.to(panel.firstElementChild, {
          scale: 0.95,
          opacity: 0.6,
          ease: 'none',
          scrollTrigger: { trigger: panels[i + 1], start: 'top 60%', end: 'top 18%', scrub: true },
        });
      });
    });
  }, { scope: ref });
  return (
    <div ref={ref} className="grid gap-6 md:gap-10">
      {Children.map(children, (child, i) => (
        <div data-panel className="md:sticky [&>*]:origin-top" style={{ top: `calc(6rem + ${i * 0.75}rem)` }}>{child}</div>
      ))}
    </div>
  );
}
