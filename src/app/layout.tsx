import type { Metadata, Viewport } from 'next';
import { archivo, jetbrainsMono } from '@/styles/fonts';
import { HYDRA, PERSON, SITE_URL } from '@/lib/content';
import './globals.css';

const title = `${PERSON.name}, ${PERSON.role} for semiconductor engineering`;
const description =
  'Adarsh Balanolla builds AI agents for semiconductor engineering at Tessolve, and Hail Hydra, an open-source multi-agent toolkit for AI coding tools.';
const image = {
  url: `${SITE_URL}og.png`,
  width: 1200,
  height: 630,
  alt: 'Adarsh Balanolla, GenAI Engineer, above colored lines converging on a square wave',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  alternates: { canonical: SITE_URL },
  openGraph: {
    title,
    description,
    url: SITE_URL,
    siteName: PERSON.name,
    type: 'website',
    images: [image],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export const viewport: Viewport = { themeColor: '#0a0b10', colorScheme: 'light' };

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PERSON.name,
  jobTitle: PERSON.role,
  url: SITE_URL,
  worksFor: { '@type': 'Organization', name: PERSON.company },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'The University of Texas at Dallas' },
  sameAs: [PERSON.github, PERSON.linkedin, HYDRA.npm],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${jetbrainsMono.variable}`}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </body>
    </html>
  );
}
