'use client';

import { useRef } from 'react';
import { SplitHeading } from '@/components/motion/split-heading';
import { Tag } from '@/components/ui/tag';
import { about, skills } from '@/content/site';
import { gsap, MOTION_OK, SplitText, useGSAP } from '@/lib/gsap';

export function About() {
  const text = useRef<HTMLParagraphElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      // Words light up as you read down the page. By default SplitText moves the text into a label,
      // which screen readers may ignore on a paragraph.
      const split = SplitText.create(text.current, { type: 'words', aria: 'none' });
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
      <div className="wrap">
        <SplitHeading className="title">About me</SplitHeading>
        <p ref={text} className="mx-auto max-w-[42rem] text-balance text-center font-display text-[clamp(1.25rem,2.1vw,1.6rem)] font-medium leading-snug tracking-tight">{about.lead}</p>
        <p className="mx-auto mt-4 max-w-[34rem] text-balance text-center text-muted">{about.note}</p>

        <h3 className="mb-10 mt-14 flex items-center gap-5 font-mono text-sm font-normal tracking-normal text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line md:mb-12 md:mt-20">
          Tools I use
        </h3>
        <ul className="grid gap-x-12 gap-y-10 md:grid-cols-3">
          {skills.map((s) => (
            <li key={s.group}>
              <h4 className="mb-4 flex items-center gap-3 font-semibold tracking-tight before:h-px before:w-5 before:bg-accent">{s.group}</h4>
              <ul className="flex flex-wrap gap-2">
                {s.tools.map((t) => <Tag key={t}>{t}</Tag>)}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
