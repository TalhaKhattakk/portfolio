import type { Project } from '@/content/projects';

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
          <svg viewBox="0 0 16 16" width="17" height="17" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          Source code<NewTab />
        </a>
      )}
    </div>
  );
}
