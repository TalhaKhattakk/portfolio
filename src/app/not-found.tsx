import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap grid min-h-svh content-center justify-items-center text-center gap-6">
      <h1 className="text-4xl">This page doesn&apos;t exist</h1>
      <p className="text-muted">The link may be old, or the address may have a typo.</p>
      <Link href="/" className="btn">Go to the home page</Link>
    </div>
  );
}
