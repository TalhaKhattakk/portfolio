import { site } from '@/content/site';
import { shareImage } from '@/lib/share-image';

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return shareImage(site.name, 'Websites and apps, built start to finish.', size);
}
