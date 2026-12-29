import type { Metadata } from 'next';
import Link from 'next/link';
import { Magnetic } from '@/components/motion/magnetic';
import { SlideIn } from '@/components/motion/slide-in';
import { ProjectShot } from '@/components/ui/project-shot';
import { Tag } from '@/components/ui/tag';
import { projects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Projects',
  description: `Projects by Talha Khattak: ${projects.map((p) => p.name).join(', ')}.`,
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <>
      <header className="wrap grid justify-items-center gap-5 pb-14 pt-28 text-center md:pb-20 md:pt-36">
        <h1 className="text-[clamp(2.1rem,4.4vw,3.6rem)]">
          <span className="rise"><span>Projects</span></span>
        </h1>
        <p className="max-w-[34rem] text-balance text-muted md:text-lg md:leading-relaxed">What I&apos;ve built, why it exists, and where each one stands today.</p>
      </header>

      <div className="wrap grid gap-20 pb-24 md:gap-32 md:pb-36">
        {projects.map((p, i) => {
          // The picture starts on the left and swaps sides with every project
          const flipped = i % 2 === 1;
          return (
            <article key={p.slug} className="relative grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <SlideIn from={flipped ? 'right' : 'left'} className={flipped ? 'md:order-last' : ''}>
                {/* Same target as the text link below, so keyboards and screen readers skip this one */}
                <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true" className="group block">
                  <ProjectShot project={p} preload={i === 0} half />
                </Link>
              </SlideIn>
              <SlideIn from={flipped ? 'left' : 'right'} className="grid gap-4">
                <h2 className="text-2xl md:text-3xl">{p.name}</h2>
                <p className="font-mono text-sm text-accent">{p.kind}</p>
                <p className="text-muted">{p.summary}</p>
                <p className="text-muted">{p.problem}</p>
                <ul aria-label="Built with" className="flex flex-wrap gap-2 pt-1">{p.stack.map((t) => <Tag key={t}>{t}</Tag>)}</ul>
                <p className="text-sm">Status: {p.status}</p>
                <p>
                  <Link href={`/projects/${p.slug}`} className="link font-mono text-sm">
                    See how it works<span className="sr-only">: {p.name}</span>
                  </Link>
                </p>
              </SlideIn>
            </article>
          );
        })}
      </div>

      <section className="border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
          <h2 className="text-2xl md:text-3xl">Have something in mind?</h2>
          <Magnetic><Link href="/#contact" className="btn">Start a project</Link></Magnetic>
        </div>
      </section>
    </>
  );
}
