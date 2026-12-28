import Image from 'next/image';
import type { Project } from '@/content/projects';
import { findProjectShot } from '@/lib/project-shots';

/** The project's real screenshot, or an honest empty space until there is one. */
export function ProjectShot({ project, preload }: { project: Project; preload?: boolean }) {
  const src = findProjectShot(project.slug);
  if (src)
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface">
        <Image src={src} alt={`Screenshot of ${project.name}`} fill preload={preload} sizes="(min-width: 768px) 66rem, 100vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]" />
      </div>
    );
  return (
    <div className="grid aspect-[16/10] place-items-center rounded-xl border border-dashed border-edge text-sm text-muted transition-colors group-hover:border-muted group-hover:text-snow">
      <p className="px-6 text-center">Screenshot to come</p>
    </div>
  );
}
