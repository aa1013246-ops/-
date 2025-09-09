import Link from 'next/link';
import LanguageSwitcher from './LanguageSwitcher';
import {useTranslations, useLocale} from 'next-intl';

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const alt = locale === 'ar' ? 'الأعمال الذهبية للأستقدام' : 'Golden Business for Recruitment';
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <img src="/logo.png" alt={alt} className="h-10 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:text-amber-600">{t('home')}</Link>
          <Link href="/products" className="hover:text-amber-600">{t('products')}</Link>
          <Link href="/categories" className="hover:text-amber-600">{t('categories')}</Link>
          <Link href="/faqs" className="hover:text-amber-600">الأسئلة الشائعة</Link>
          <Link href="/contact" className="hover:text-amber-600">{t('contact')}</Link>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
