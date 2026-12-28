import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Magnetic } from '@/components/motion/magnetic';
import { ProjectLinks } from '@/components/ui/project-links';
import { ProjectShot } from '@/components/ui/project-shot';
import { SplitHeading } from '@/components/motion/split-heading';
import { projects } from '@/content/projects';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.summary, alternates: { canonical: `/projects/${slug}` } } : {};
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12">
      <SplitHeading className="text-xl md:text-2xl">{title}</SplitHeading>
      <div className="max-w-[62ch] text-muted">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article>
      <header className="wrap grid justify-items-center gap-5 pb-12 pt-28 text-center md:pt-36">
        <h1 className="text-[clamp(2.1rem,4.4vw,3.6rem)]">
          <span className="rise"><span>{p.name}</span></span>
        </h1>
          <p className="max-w-[38rem] text-muted md:text-lg md:leading-relaxed">{p.summary}</p>
          <ProjectLinks project={p} />
          <dl className="mt-6 grid w-full gap-5 border-t border-line pt-8 md:grid-cols-3 md:gap-8">
            <div><dt className="mb-1 font-mono text-sm text-accent">Type</dt><dd className="text-muted">{p.kind}</dd></div>
            <div><dt className="mb-1 font-mono text-sm text-accent">Status</dt><dd className="text-muted">{p.status}</dd></div>
            <div><dt className="mb-1 font-mono text-sm text-accent">Built with</dt><dd className="text-muted">{p.stack.join(', ')}</dd></div>
          </dl>
      </header>
      <div className="wrap pb-14"><ProjectShot project={p} preload /></div>
      <div className="wrap">
        <Block title="The idea"><p>{p.problem}</p></Block>
        {p.approach && <Block title="The approach"><p>{p.approach}</p></Block>}
        <Block title="What it does">
          <dl className="grid gap-6">
            {p.features.map((f) => (
              <div key={f.title}><dt className="font-semibold text-snow">{f.title}</dt><dd>{f.text}</dd></div>
            ))}
          </dl>
        </Block>
        <Block title="Under the hood">
          <ul className="grid list-disc gap-4 pl-5 marker:text-accent">{p.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </Block>
        <Block title="Where it stands"><p>{p.note}</p></Block>
        {p.next && <Block title="What comes next"><p>{p.next}</p></Block>}
      </div>
      <nav aria-label="Next project" className="mt-8 border-t border-line">
        <div className="wrap flex flex-wrap items-center justify-between gap-6 py-12">
          <Link href={`/projects/${next.slug}`} data-cursor="Open" className="group">
            <span className="font-mono text-sm text-muted">Next project</span>
            <span className="block font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-accent md:text-3xl">{next.name}</span>
          </Link>
          <Magnetic><Link href="/#contact" className="btn">Start a project</Link></Magnetic>
        </div>
      </nav>
    </article>
  );
}
