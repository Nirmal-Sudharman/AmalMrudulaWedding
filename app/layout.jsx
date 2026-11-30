import { Cinzel, Cormorant_Garamond, Pinyon_Script } from 'next/font/google';
import { wedding } from '@/lib/wedding';
import './globals.css';

const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

const caps = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-caps',
  display: 'swap',
});

const script = Pinyon_Script({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-script',
  display: 'swap',
});

// Public address of the site. On Vercel this is filled in automatically;
// set NEXT_PUBLIC_SITE_URL if you attach a custom domain.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

const ogImage = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: `Wedding invitation of ${wedding.shortNames}, ${wedding.date.long}`,
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: wedding.siteTitle,
  description: wedding.siteDescription,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: wedding.shortNames,
    title: wedding.siteTitle,
    description: wedding.siteDescription,
    locale: 'en_IN',
    images: [ogImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: wedding.siteTitle,
    description: wedding.siteDescription,
    images: [ogImage.url],
  },
  robots: { index: false, follow: false },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#4a0d16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${caps.variable} ${script.variable}`}>
      <body>
        <noscript>
          <style>{'.cover{display:none!important}.reveal{opacity:1!important;transform:none!important}html.is-locked{overflow:auto!important}'}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
