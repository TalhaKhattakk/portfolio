import { projects } from '@/content/projects';
import { nav } from '@/content/site';

/** Words a visitor can type on the 3D keyboard, and where each one leads. */
const commands = new Map<string, { label: string; href: string }>([
  ...[...nav, { label: 'Contact', href: '/#contact' }].map((n) => [n.label.toLowerCase(), n] as const),
  ...projects.map((p) => [p.name.toLowerCase(), { label: p.name, href: `/work/${p.slug}` }] as const),
]);
commands.set('aqi', commands.get('aqipredictor')!);

export const findCommand = (text: string) => commands.get(text.trim().toLowerCase());

/** Shown on the keyboard's screen in turn with the name. */
export const HINTS = ['Type “work”', 'Type “contact”', 'Type “destiny”', 'Type “about”'];
export const NOT_FOUND = 'Try “work” or “about”';
