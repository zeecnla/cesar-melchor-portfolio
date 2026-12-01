import type { Metadata } from 'next';
import { CONTACT_EMAIL, GITHUB_URL, LINKEDIN_URL, SITE_URL } from './site';

export const DEFAULT_TITLE =
  'Custom Software & Workflow Automation Developer | Los Angeles | Cesar Melchor';

export const DEFAULT_DESCRIPTION =
  'Freelance full stack developer in Los Angeles. I build custom business software and automate paper and manual workflows with .NET, React, and SQL Server.';

interface PageSEO {
  title?: string;
  description?: string;
  /** Path of the page, e.g. "/privacy". Used for canonical and og:url. */
  path?: string;
}

/**
 * Page metadata. The OG/Twitter image comes from src/app/opengraph-image.tsx
 * (Next's file convention), so it isn't set here.
 */
export function buildMetadata({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
}: PageSEO = {}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: 'Cesar Melchor',
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

/** Site-wide defaults, used by the root layout. */
export const rootMetadata: Metadata = {
  ...buildMetadata(),
  metadataBase: new URL(SITE_URL),
  authors: [{ name: 'Cesar Melchor', url: SITE_URL }],
  creator: 'Cesar Melchor',
  formatDetection: { email: false, address: false, telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}/#business`,
  name: 'Cesar Melchor: Custom Software & Workflow Automation',
  description: DEFAULT_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image`,
  email: CONTACT_EMAIL,
  areaServed: { '@type': 'City', name: 'Los Angeles' },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Los Angeles',
    addressRegion: 'CA',
    addressCountry: 'US',
  },
  founder: {
    '@type': 'Person',
    name: 'Cesar Melchor',
    jobTitle: 'Full Stack Developer',
    sameAs: [LINKEDIN_URL, GITHUB_URL],
  },
  sameAs: [LINKEDIN_URL, GITHUB_URL],
  knowsAbout: [
    'Workflow automation',
    'Custom business software',
    'System integration',
    'Data migration',
    'C#',
    'ASP.NET Core',
    'React',
    'Next.js',
    'SQL Server',
    'DocuWare',
  ],
};
