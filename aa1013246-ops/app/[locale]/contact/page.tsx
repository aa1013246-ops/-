import Link from 'next/link';
import {useTranslations} from 'next-intl';

export const dynamic = 'force-static';

export default function ContactPage() {
  const t = useTranslations('cta');
  const c = useTranslations('contact');
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-amber-700 mb-6">{t('call')}</h1>
      <div className="space-y-4 text-lg">
        <p>
          <a href={`tel:${c('phone')}`} className="text-amber-700 hover:underline">{c('phone')}</a>
        </p>
        <p>
          <a href={`https://wa.me/${c('whatsapp').replace(/[^\d]/g,'')}`} target="_blank" rel="noopener" className="text-[#25D366] hover:underline">WhatsApp</a>
        </p>
        <p>
          <Link href={c('mapsUrl')} target="_blank" rel="noopener" className="inline-flex items-center gap-2 bg-amber-600 text-white px-5 py-3 rounded-full shadow hover:brightness-110">
            {t('map')}
          </Link>
        </p>
      </div>
    </main>
  );
}
