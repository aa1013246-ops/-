import Script from 'next/script';

export default function StructuredData({ locale }: { locale: 'ar' | 'en' }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: locale === 'ar' ? 'الأعمال الذهبية للأستقدام' : 'Golden Business for Recruitment',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    telephone: '+96566023227',
    areaServed: { '@type': 'Country', name: 'Kuwait' },
    sameAs: [
      'https://www.instagram.com/gbr.kw',
      'https://twitter.com/gold_bkw',
      'https://www.tiktok.com/@gbr.kw'
    ],
    hasMap: 'https://maps.app.goo.gl/c92hE7sp38ggkAEZA',
    contactPoint: [{
      '@type': 'ContactPoint',
      telephone: '+96566023227',
      contactType: 'customer service',
      areaServed: 'KW',
      availableLanguage: ['ar', 'en']
    }]
  } as const;

  return (
    <Script id="ld-localbusiness" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
