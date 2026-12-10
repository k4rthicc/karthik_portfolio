import type {Metadata, Viewport} from 'next';
import type {ReactNode} from 'react';
import {Analytics} from '@/components/Analytics';
import {SiteHeader} from '@/components/SiteHeader';
import {SmoothScroll} from '@/components/SmoothScroll';
import {person, SITE_URL} from '@/content/site';
import {withBase} from '@/lib/base';
import {themeScript} from '@/lib/theme';
import './globals.css';

const description =
  'Karthik Anand: IAM Engineer at NCS Group building AI products for identity security. Case studies, product teardowns and writing on AI, identity and product.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {default: `${person.name} · AI, Identity & Product`, template: `%s · ${person.name}`},
  description,
  keywords: ['AI Product Manager', 'Identity security', 'IAM', 'SailPoint', 'AI agents', 'Enterprise AI', 'Karthik Anand'],
  authors: [{name: person.name}],
  openGraph: {type: 'website', title: `${person.name} · Turning security problems into AI products`, description, url: '/', siteName: person.name},
  twitter: {card: 'summary_large_image', title: `${person.name} · AI, Identity & Product`, description},
  alternates: {canonical: '/'},
};

export const viewport: Viewport = {
  themeColor: '#0e1015',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: person.name,
  jobTitle: 'Identity & Access Management Engineer',
  worksFor: {'@type': 'Organization', name: 'NCS Group'},
  url: SITE_URL,
  sameAs: [person.linkedin, person.github],
  knowsAbout: ['Identity and Access Management', 'SailPoint IdentityIQ', 'AI agents', 'Product management'],
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html: themeScript}} />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'><circle cx='8' cy='8' r='8' fill='%232f4bf0'/><text x='8' y='11' font-size='7' font-family='Arial' font-weight='700' text-anchor='middle' fill='%23fff'>KA</text></svg>" />
        <link rel="preload" as="image" href={withBase('/faces/base.webp')} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@1&display=swap" rel="stylesheet" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Unbounded:wght@700&family=JetBrains+Mono:wght@500&family=IM+Fell+English:ital@1&display=swap"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}} />
      </head>
      <body className="bg-page text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-page">
          Skip to content
        </a>
        <SmoothScroll />
        <SiteHeader />
        <main id="main">{children}</main>
        <Analytics />
      </body>
    </html>
  );
}
