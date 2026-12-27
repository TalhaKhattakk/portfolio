import fs from 'node:fs';
import path from 'node:path';

/** Finds /public/projects/<slug>.<ext>, so adding a screenshot is just dropping in a file. */
export function findProjectShot(slug: string): string | null {
  for (const ext of ['avif', 'webp', 'png', 'jpg', 'jpeg']) {
    const file = `${slug}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', 'projects', file))) return `/projects/${file}`;
  }
  return null;
}
