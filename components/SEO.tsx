import React from 'react';
import Head from 'next/head';
import { seoData } from '../portfolio';

export default function SEO() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: seoData.author,
    url: seoData.url,
    image: seoData.image,
    jobTitle: 'Technical Product Manager',
    worksFor: {
      '@type': 'Organization',
      name: 'Bongo (Stellar Digital Limited)',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'University of Science and Technology Chittagong',
    },
    sameAs: [
      'https://www.linkedin.com/in/solaimanhridoy/',
      'https://github.com/solaimanhridoy',
      'https://twitter.com/SolaimanHridoy1',
    ],
    description: seoData.description,
    knowsAbout: [
      'Product Management',
      'Data Analytics',
      'AI Product Strategy',
      'OTT Platforms',
      'Digital Media',
    ],
  };

  return (
    <Head>
      <title>{seoData.title}</title>
      <meta name="title" content={seoData.title} />
      <meta name="author" content={seoData.author} />
      <meta name="description" content={seoData.description} />
      <meta name="keywords" content={seoData.keywords.join(', ')} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={seoData.url} />

      {/* Viewport */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#ffc61a" />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={seoData.url} />
      <meta property="og:title" content={seoData.title} />
      <meta property="og:description" content={seoData.description} />
      <meta property="og:image" content={seoData.image} />
      <meta property="og:site_name" content="Solaiman Hridoy" />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={seoData.url} />
      <meta name="twitter:title" content={seoData.title} />
      <meta name="twitter:description" content={seoData.description} />
      <meta name="twitter:image" content={seoData.image} />
      <meta name="twitter:creator" content="@SolaimanHridoy1" />

      <link
        rel="preload"
        href="/fonts/archivo-latin.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />

      {/* Favicon */}
      <link rel="apple-touch-icon" sizes="120x120" href="/favicon.png" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon.png" />

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </Head>
  );
}
