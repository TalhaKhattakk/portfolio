import Link from 'next/link';
import { projects } from '@/content/projects';
import { SplitHeading } from '@/components/motion/split-heading';

/** A short list. The full story of each project is on the projects page. */
export function Projects() {
  return (
    <section id="projects" className="wrap section">
      <SplitHeading className="title !mb-4">Projects</SplitHeading>
      <p className="mx-auto mb-10 max-w-[34rem] text-balance text-center text-muted md:mb-14">
        I&apos;ve built online stores, a mobile shopping app, a brick factory&apos;s back office, a Windows file converter and a system that forecasts Lahore&apos;s air.
      </p>
      <ul className="border-t border-line">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/projects/${p.slug}`} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 md:grid-cols-[1fr_2fr_auto] md:py-8">
              <h3 className="text-xl md:text-2xl">{p.name}</h3>
              <p className="col-span-2 row-start-2 text-muted transition-colors group-hover:text-snow md:col-span-1 md:row-start-auto">{p.line}</p>
              <span aria-hidden="true" className="col-start-2 row-start-1 text-muted transition duration-300 group-hover:translate-x-1 group-hover:text-snow md:col-start-3">&rarr;</span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-center md:mt-12"><Link href="/projects" className="btn btn-quiet">See all projects</Link></p>
    </section>
  );
}
