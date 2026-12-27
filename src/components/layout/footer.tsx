import { site } from '@/content/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex justify-between gap-6 py-8 font-mono text-sm text-muted">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <a href={site.github} className="hover:text-accent">GitHub</a>
      </div>
    </footer>
  );
}
