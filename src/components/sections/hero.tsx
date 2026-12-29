'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { Component, useCallback, useState, useSyncExternalStore } from 'react';
import { MOTION_OK } from '@/lib/gsap';
import { Magnetic } from '@/components/motion/magnetic';

const KeyboardScene = dynamic(() => import('@/components/keyboard/keyboard-scene'), { ssr: false });

/** Catches a keyboard that could not be downloaded or crashed. */
class SceneBoundary extends Component<{ children: React.ReactNode; onFail: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

const watchMotion = (cb: () => void) => {
  const q = matchMedia(MOTION_OK);
  q.addEventListener('change', cb);
  return () => q.removeEventListener('change', cb);
};

export function Hero() {
  const calm = useSyncExternalStore(watchMotion, () => !matchMedia(MOTION_OK).matches, () => false);
  // Without 3D support the hero is just its text, with no empty space below
  const [has3d, setHas3d] = useState(true);
  const onFail = useCallback(() => setHas3d(false), []);

  return (
    <section className={`flex flex-col overflow-clip pt-28 md:pt-32 ${has3d ? 'needs-3d md:min-h-[max(100svh,46rem)]' : ''}`}>
      <noscript><style>{'.needs-3d { min-height: 0 !important } .needs-3d > .only-3d { display: none }'}</style></noscript>
      <div className="wrap pointer-events-none relative z-10 grid justify-items-center gap-5 text-center">
        <h1 className="text-[clamp(2.1rem,4.4vw,3.6rem)] text-muted">
          <span className="rise"><span>Websites and apps,</span></span>
          <span className="rise"><span>built <span className="wipe text-snow">start to finish.</span></span></span>
        </h1>
        <p className="fade-in max-w-[34rem] text-balance text-muted md:text-lg md:leading-relaxed">
          I&apos;m Talha Khattak, a Software Developer. I turn ideas into websites, online stores and apps, and you work with me directly.
        </p>
        <div className="fade-in pointer-events-auto mt-2 flex flex-wrap justify-center gap-3">
          <Magnetic><a href="#contact" className="btn">Start a project</a></Magnetic>
          <Magnetic><Link href="/projects" className="btn btn-quiet">My projects</Link></Magnetic>
        </div>
      </div>
      {has3d && (
        <>
          {/* The scene starts behind the text so its glow has no visible edge */}
          <div className="only-3d relative -mt-8 aspect-[3/2] max-h-[24rem] md:-mt-10 md:aspect-auto md:max-h-none md:min-h-[24rem] md:flex-1">
            <div className="absolute inset-0 [mask-image:linear-gradient(transparent,black_14%,black_84%,transparent)]">
              <SceneBoundary onFail={onFail}><KeyboardScene key={String(calm)} calm={calm} onFail={onFail} /></SceneBoundary>
            </div>
          </div>
          <p className="only-3d caption wrap md:pb-8 text-center text-sm text-muted">
            <span>You can write on this keyboard</span>
            <span>Fun fact: write &ldquo;projects&rdquo;, &ldquo;about&rdquo; or a project name to go there</span>
          </p>
        </>
      )}
    </section>
  );
}
