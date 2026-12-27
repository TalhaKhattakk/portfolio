'use client';

import { useRef } from 'react';
import { gsap, MOTION_OK, SplitText, useGSAP } from '@/lib/gsap';

/** A heading whose lines slide up as it scrolls into view. Plain text without JavaScript. */
export function SplitHeading({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const split = SplitText.create(ref.current, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'split-line',
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1,
            stagger: 0.09,
            ease: 'expo.out',
            scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
          }),
      });
      return () => split.revert();
    });
  }, { scope: ref });
  return <h2 ref={ref} className={className}>{children}</h2>;
}
