import {useTranslations} from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="border-t border-neutral-200 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-neutral-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} {t('rights')}</p>
        <div className="flex items-center gap-4">
          <a href="https://wa.me/96566023227" target="_blank" rel="noopener" className="hover:text-amber-600">WhatsApp</a>
          <a href="tel:+96566023227" className="hover:text-amber-600">+965 66023227</a>
        </div>
      </div>
    </footer>
  );
}
