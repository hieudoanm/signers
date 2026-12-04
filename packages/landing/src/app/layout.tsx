import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('signers-theme');if(!t){t='signers-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/signers';
const BASE = process.env.NODE_ENV === 'production' ? '/signers' : '';
// next/image with unoptimized does not apply basePath — mirror next.config.ts.
const LOGO =
  process.env.NODE_ENV === 'production' ? '/signers/logo.svg' : '/logo.svg';

const NAV_LINKS: { label: string; href: string }[] = [];

const DESCRIPTION =
  'signers — an open-source American Sign Language alphabet recogniser. MediaPipe hand landmarks become a shared dataset contract in Python and Rust, a classifier is trained on top, and the result exports to ONNX for realtime inference.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/signers/'),
  title: {
    default: 'signers — ASL alphabet recognition',
    template: '%s — signers',
  },
  description: DESCRIPTION,
  keywords: [
    'sign language',
    'ASL',
    'American Sign Language',
    'hand landmark detection',
    'MediaPipe',
    'ONNX',
    'machine learning',
  ],
  authors: [{ name: 'Hieu Doan', url: 'https://hieudoanm.github.io' }],
  category: 'science',
  openGraph: {
    siteName: 'signers',
    type: 'website',
    title: 'signers — ASL alphabet recognition',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/signers/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  icons: {
    icon: [
      { url: `${BASE}/favicon.ico`, sizes: 'any' },
      { url: `${BASE}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'signers',
      url: 'https://hieudoanm.github.io/signers/',
      description: DESCRIPTION,
    },
    {
      '@type': 'SoftwareSourceCode',
      name: 'signers',
      codeRepository: 'https://github.com/hieudoanm/signers',
      programmingLanguage: ['Python', 'Rust', 'TypeScript'],
      license: 'https://opensource.org/licenses/MIT',
    },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="signers-dark"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body
      suppressHydrationWarning
      className="bg-base-100 text-base-content m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <Navbar
        name="signers"
        logoSrc={LOGO}
        links={NAV_LINKS}
        githubUrl={GITHUB}
      />
      {children}
      <Footer
        name="signers"
        tagline="ASL alphabet recognition · MIT licensed"
        githubUrl={GITHUB}
      />
    </body>
  </html>
);

export default RootLayout;
