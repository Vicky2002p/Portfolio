import type { Metadata, Viewport } from 'next';
import { Fraunces, Inter } from 'next/font/google';
import './globals.css';
import { profile } from '@/data/profile';
import { themeInitScript } from '@/components/ThemeToggle';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  style: 'italic',
  weight: ['400', '500'],
  display: 'swap',
});

const description =
  'Full-stack developer at Mednow, working in React, TypeScript, Python and SQL. Selected work, experience, and how to reach me.';

export const metadata: Metadata = {
  metadataBase: new URL('https://iamvivek.vercel.app'),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s · ${profile.name}`,
  },
  description,
  keywords: ['Vihvek Patel', 'full-stack developer', 'React', 'Next.js', 'Python', 'Toronto'],
  authors: [{ name: profile.name }],
  creator: profile.name,
  // Points search engines at the canonical domain. Vercel also serves every
  // preview deployment on its own URL, which would otherwise split ranking.
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title: `${profile.name} | ${profile.role}`,
    description,
    siteName: profile.name,
    locale: 'en_CA',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${profile.name} | ${profile.role}`,
    description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f2e4' },
    { media: '(prefers-color-scheme: dark)', color: '#101e23' },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        {/* Sets the theme before first paint so there is no flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
