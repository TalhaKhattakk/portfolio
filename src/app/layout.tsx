import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Hanken_Grotesk, Inter } from 'next/font/google';
import { Cursor } from '@/components/motion/cursor';
import { DevNote } from '@/components/layout/dev-note';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { site } from '@/content/site';
import './globals.css';

const display = Geist({ subsets: ['latin'], variable: '--font-geist' });
const body = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-hanken' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });
// Only used on the 3D keyboard's screen, so it is fetched when the keyboard loads
const screen = Inter({ subsets: ['latin'], variable: '--font-inter', preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}, ${site.role}`, template: `%s, by ${site.name}` },
  description: site.description,
  openGraph: { type: 'website', siteName: site.name },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0e0f11' };

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  sameAs: [site.github, site.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${screen.variable}`}>
      <body>
        <a href="#main" className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-accent px-5 py-3 font-semibold text-ink focus:translate-y-0">
          Skip to content
        </a>
        <SmoothScroll />
        <Cursor />
        <DevNote />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      </body>
    </html>
  );
}
