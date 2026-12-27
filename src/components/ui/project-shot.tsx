import Image from 'next/image';
import type { Project } from '@/content/projects';
import { findProjectShot } from '@/lib/project-shots';

/** The project's real screenshot, or an honest empty space until there is one. */
export function ProjectShot({ project, priority }: { project: Project; priority?: boolean }) {
  const src = findProjectShot(project.slug);
  if (src)
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface">
        <Image src={src} alt={`Screenshot of ${project.name}`} fill priority={priority} sizes="(min-width: 768px) 66rem, 100vw" className="object-cover object-top" />
      </div>
    );
  return (
    <div className={"grid aspect-[16/10] place-items-center rounded-xl border border-dashed border-[#5a5047] text-sm text-muted"}>
      <p className="px-6 text-center">Screenshot to come</p>
    </div>
  );
}
