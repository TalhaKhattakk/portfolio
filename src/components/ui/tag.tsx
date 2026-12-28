export function Tag({ children }: { children: string }) {
  return <li className="rounded-md bg-surface px-2.5 py-1 font-mono text-[0.8125rem] text-muted transition-colors hover:text-snow">{children}</li>;
}
