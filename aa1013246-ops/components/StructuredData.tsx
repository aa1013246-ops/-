import Script from 'next/script';

export default function StructuredData({ locale }: { locale: 'ar' | 'en' }) {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const openingHoursSpecification = [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'https://schema.org/Sunday',
        'https://schema.org/Monday',
        'https://schema.org/Tuesday',
        'https://schema.org/Wednesday',
        'https://schema.org/Thursday'
      ],
      opens: '14:00',
      closes: '21:30'
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'https://schema.org/Saturday',
      opens: '15:00',
      closes: '21:30'
    }
    // Friday closed (omitted)
  ];

  const data = {
    '@context': 'https://schema.org',
    '@type': 'EmploymentAgency',
    name: locale === 'ar' ? 'الأعمال الذهبية للأستقدام' : 'Golden Business for Recruitment',
    url: base,
    telephone: '+96566023227',
    areaServed: { '@type': 'Country', name: 'Kuwait' },
    logo: `${base}/logo.png`,
    image: [`${base}/logo.png`, `${base}/hero.jpg`],
    sameAs: [
      'https://www.instagram.com/gbr.kw',
      'https://twitter.com/gold_bkw',
      'https://www.tiktok.com/@gbr.kw'
    ],
    hasMap: 'https://maps.app.goo.gl/c92hE7sp38ggkAEZA',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '54F6+7WP, Al Funaytis',
      addressLocality: 'Al Funaytis',
      addressCountry: 'KW'
    },
    openingHoursSpecification,
    openingHours: ['Su,Mo,Tu,We,Th 14:00-21:30', 'Sa 15:00-21:30'],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+96566023227',
        contactType: 'customer service',
        areaServed: 'KW',
        availableLanguage: ['ar', 'en']
      }
    ]
  } as const;

  return (
    <Script id="ld-localbusiness" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
