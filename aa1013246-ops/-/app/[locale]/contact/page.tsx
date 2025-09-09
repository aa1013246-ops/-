import Link from 'next/link';
import {useTranslations} from 'next-intl';
import BusinessHours from '@/components/BusinessHours';

export const dynamic = 'force-static';

export default function ContactPage() {
  const t = useTranslations('cta');
  const c = useTranslations('contact');
  const phone = c('phone');
  const phoneDigits = phone.replace(/[^\d+]/g, '');
  const waDigits = c('whatsapp').replace(/[^\d+]/g, '');
  const address = c('address');
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-amber-700 mb-6">{t('call')}</h1>
      <div className="space-y-4 text-lg">
        <p>
          <a href={`tel:${phoneDigits}`} className="text-amber-700 hover:underline">{phone}</a>
        </p>
        <p>
          <a href={`https://wa.me/${waDigits.replace('+','')}`} target="_blank" rel="noopener" className="text-[#25D366] hover:underline">WhatsApp</a>
        </p>
        <p>
          <Link href={c('mapsUrl')} target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-amber-600 text-white px-5 py-3 rounded-full shadow hover:brightness-110">
            {t('map')}
          </Link>
        </p>
        <p className="text-neutral-700">{address}</p>
      </div>
      <BusinessHours />
    </main>
  );
}
