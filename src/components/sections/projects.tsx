import Link from 'next/link';
import { projects } from '@/content/projects';
import { ProjectShot } from '@/components/ui/project-shot';
import { SplitHeading } from '@/components/motion/split-heading';
import { Stack } from '@/components/motion/stack';

export function Projects() {
  return (
    <section id="projects" className="wrap section">
      <SplitHeading className="title !mb-4">Projects</SplitHeading>
      <p className="mx-auto mb-10 max-w-[34rem] text-balance text-center text-muted md:mb-14">
        I&apos;ve built a car parts marketplace, a clothing store and a system that forecasts Lahore&apos;s air.
      </p>
      <Stack>
        {projects.map((p) => (
          <article key={p.slug} className="card relative grid gap-8 p-6 transition-colors hover:border-edge md:grid-cols-2 md:items-center md:gap-12 md:p-10">
            <div className="grid gap-4">
              <h3 className="text-2xl md:text-3xl">{p.name}</h3>
              <p className="font-mono text-sm text-accent">{p.kind}</p>
              <p className="max-w-[46ch] text-muted">{p.summary}</p>
              <p className="text-sm">Status: {p.status}</p>
              <Link href={`/projects/${p.slug}`} data-cursor="Open" className="link mt-1 font-mono text-sm after:absolute after:inset-0 after:rounded-2xl">
                See how it works<span className="sr-only">: {p.name}</span>
              </Link>
            </div>
            <ProjectShot project={p} />
          </article>
        ))}
      </Stack>
    </section>
  );
}
