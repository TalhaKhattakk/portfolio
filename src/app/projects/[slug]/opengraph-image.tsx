import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { shareImage } from '@/lib/share-image';

export const alt = `A project by ${site.name}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return shareImage(`A project by ${site.name}`, p?.name ?? 'Projects', size, p?.line);
}
