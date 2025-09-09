import {useTranslations, useLocale} from 'next-intl';
import LanguageSwitcher from './LanguageSwitcher';

export default function Footer() {
  const t = useTranslations('footer');
  const c = useTranslations('contact');
  const locale = useLocale();
  const phone = c('phone');
  const digits = phone.replace(/[^\d+]/g, '');
  const waDigits = c('whatsapp').replace(/[^\d+]/g, '');
  return (
    <footer className="border-top border-neutral-200 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} {t('rights')}</p>
        <div className="flex items-center gap-4">
          <a href={`https://wa.me/${waDigits.replace('+','')}`} target="_blank" rel="noopener" className="hover:text-amber-600">WhatsApp</a>
          <a href={`tel:${digits}`} className="hover:text-amber-600">{phone}</a>
          <LanguageSwitcher key={locale} />
        </div>
      </div>
    </footer>
  );
}
