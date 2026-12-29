import { projects } from '@/content/projects';
import { nav } from '@/content/site';

/** Words a visitor can type on the 3D keyboard, and where each one leads. */
const commands = new Map<string, { label: string; href: string }>([
  ...[...nav, { label: 'Contact', href: '/#contact' }].map((n) => [n.label.toLowerCase(), n] as const),
  ...projects.map((p) => [p.name.toLowerCase(), { label: p.name, href: `/projects/${p.slug}` }] as const),
]);
commands.set('work', commands.get('projects')!);
commands.set('aqi', commands.get('aqipredictor')!);
commands.set('books', commands.get('book recommender')!);

export const findCommand = (text: string) => commands.get(text.trim().toLowerCase());

/** Hidden words that make the keyboard do something instead of opening a page. */
const EGGS = ['hello', 'hire me', 'coffee', 'party', 'play'] as const;
export const findEgg = (text: string) => EGGS.find((egg) => egg === text.trim().toLowerCase());

/** Shown on the keyboard's screen in turn with the name. */
export const HINTS = ['Type “projects”', 'Type “contact”', 'Type “destiny”', 'Type “about”'];
export const NOT_FOUND = 'Try “projects” or “about”';
