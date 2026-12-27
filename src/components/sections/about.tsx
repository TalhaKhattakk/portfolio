'use client';

import { useRef } from 'react';
import { about, skills } from '@/content/site';
import { gsap, MOTION_OK, SplitText, useGSAP } from '@/lib/gsap';

export function About() {
  const text = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Words light up as you read down the page
      const split = SplitText.create(text.current, { type: 'words' });
      gsap.from(split.words, {
        opacity: 0.16,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: text.current, start: 'top 80%', end: 'bottom 55%', scrub: true },
      });
      return () => split.revert();
    });
  }, { scope: text });

  return (
    <section id="about" className="section border-y border-line">
      <div className="wrap grid justify-items-center gap-14 md:gap-20">
        <h2 className="sr-only">About me</h2>
        <p ref={text} className="max-w-[44rem] text-balance text-center font-display text-[clamp(1.35rem,2.5vw,1.9rem)] font-medium leading-snug tracking-tight">{about}</p>
        <dl className="grid w-full gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s) => (
            <div key={s.group}><dt className="mb-2 font-mono text-sm text-accent">{s.group}</dt><dd className="mx-auto max-w-[24ch] text-sm leading-relaxed text-muted">{s.items}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
