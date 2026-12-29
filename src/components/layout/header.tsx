'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { nav, site } from '@/content/site';

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    // The full menu bar appears on wide screens, so the phone menu makes way for it
    const wide = matchMedia('(min-width: 768px)');
    const onWide = () => { if (wide.matches) menu.current?.close(); };
    wide.addEventListener('change', onWide);
    return () => {
      window.removeEventListener('scroll', onScroll);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  const close = () => menu.current?.close();

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? 'bg-ink/85 backdrop-blur-md' : ''}`}>
      <div className="wrap flex h-16 items-center justify-between gap-6 border-b border-edge/60 font-mono text-sm">
        <Link href="/" className="font-medium">{site.name}</Link>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((n) => <Link key={n.href} href={n.href} className="py-3 text-muted transition-colors hover:text-snow">{n.label}</Link>)}
          <Link href="/#contact" className="rounded-lg border border-edge px-4 py-2 transition-colors hover:border-accent hover:text-accent">Contact</Link>
        </nav>
        <button type="button" className="py-3 md:hidden" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>Menu</button>
      </div>
      <dialog ref={menu} aria-label="Menu" data-lenis-prevent className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-snow">
        <div className="wrap flex h-full flex-col pb-10">
          <div className="flex h-16 items-center justify-end font-mono text-sm">
            <button type="button" className="py-3" onClick={close}>Close</button>
          </div>
          <nav aria-label="Mobile" className="grid flex-1 content-center justify-items-center gap-4">
            {[...nav, { label: 'Contact', href: '/#contact' }].map((n) => (
              <Link key={n.href} href={n.href} onClick={close} className="py-2 font-display text-3xl font-semibold tracking-tight">{n.label}</Link>
            ))}
          </nav>
        </div>
      </dialog>
    </header>
  );
}
