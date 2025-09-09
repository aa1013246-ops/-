import Image from 'next/image';
import {useTranslations} from 'next-intl';

export const dynamic = 'force-static';

export default function HomePage() {
  const t = useTranslations('home');
  return (
    <main>
      <section className="relative">
        <Image src="/hero.jpg" alt="Hero" width={1920} height={700} className="w-full h-[40vh] md:h-[60vh] object-cover" priority />
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-semibold text-amber-700 mb-4">{t('headline')}</h2>
        <p className="text-neutral-700 leading-8">{t('about')}</p>
      </section>
    </main>
  );
}
