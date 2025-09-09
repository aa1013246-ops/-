import type {Metadata} from 'next';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import { Changa } from 'next/font/google';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FAB from '@/components/FAB';
import StructuredData from '@/components/StructuredData';
import '../globals.css';

const changa = Changa({
  variable: '--font-changa',
  subsets: ['arabic','latin'],
  display: 'swap',
  weight: ['400','600','700'],
  preload: true
});

export const dynamic = 'force-static';

export const generateMetadata = async ({params:{locale}}: {params: {locale: string}}): Promise<Metadata> => {
  const isAr = locale === 'ar';
  const title = isAr ? 'الأعمال الذهبية للأستقدام' : 'Golden Business for Recruitment';
  const description = isAr
    ? 'الأعمال الذهبية للأستقدام تقدم حلول متنوعه تناسب جميع الاحتياجات تحت اشراف نخبة من المختصين في مجال الاستقدام'
    : 'Golden Business for Recruitment provides diverse solutions to meet all needs.';
  return {
    title: { default: title, template: `%s | ${title}` },
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ar: '/ar',
        en: '/en'
      }
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url: `/${locale}`,
      siteName: title
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  };
};

export default async function LocaleLayout({
  children,
  params: { locale }
}: Readonly<{children: React.ReactNode; params: {locale: string}}>) {
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return (
    <div dir={dir} className={`${changa.variable}`}>
      <NextIntlClientProvider locale={locale} messages={messages}>
        <StructuredData locale={locale as 'ar'|'en'} />
        <Navbar />
        {children}
        <Footer />
        <FAB />
      </NextIntlClientProvider>
    </div>
  );
}
