import type { Project } from '@/content/projects';
import { GitHubIcon } from '@/components/ui/icons';

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>;

/** Buttons to the running site, the installer and the code, for projects that have them. */
export function ProjectLinks({ project: { live, download, source } }: { project: Project }) {
  if (!live && !download && !source) return null;
  return (
    <div className="mt-2 flex flex-wrap justify-center gap-3">
      {live && (
        <a href={live} target="_blank" rel="noopener noreferrer" className="btn gap-2.5">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6.5 3H3v10h10V9.5M9.5 2.5h4v4M13.2 2.8 7.5 8.5" />
          </svg>
          Live site<NewTab />
        </a>
      )}
      {download && (
        <a href={download} className="btn gap-2.5">
          <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 2v8M4.5 6.8 8 10.2l3.5-3.4M2.5 13.5h11" />
          </svg>
          Download for Windows
        </a>
      )}
      {source && (
        <a href={source} target="_blank" rel="noopener noreferrer" className="btn btn-quiet gap-2.5">
          <GitHubIcon />
          Source code<NewTab />
        </a>
      )}
    </div>
  );
}
