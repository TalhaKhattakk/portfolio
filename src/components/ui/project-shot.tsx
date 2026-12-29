import Image from 'next/image';
import type { Project } from '@/content/projects';
import { findProjectShot } from '@/lib/project-shots';

/** The project's picture, or an honest empty space until there is one. `half` is for two-column layouts, so a smaller file is loaded. */
export function ProjectShot({ project, preload, half }: { project: Project; preload?: boolean; half?: boolean }) {
  const src = findProjectShot(project.slug);
  if (src)
    return (
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-surface">
        <Image src={src} alt={`Preview of ${project.name}`} fill preload={preload} sizes={half ? '(min-width: 1184px) 32rem, (min-width: 768px) 45vw, 100vw' : '(min-width: 1184px) 68rem, 100vw'} className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]" />
      </div>
    );
  return (
    <div className="grid aspect-[16/10] place-items-center rounded-xl border border-dashed border-edge text-sm text-muted transition-colors group-hover:border-muted group-hover:text-snow">
      <p className="px-6 text-center">Screenshot to come</p>
    </div>
  );
}
