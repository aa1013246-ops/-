"use client";
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/i18n/routing';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  function toggle() {
    const next = locale === 'ar' ? 'en' : 'ar';
    router.push({pathname}, {locale: next});
  }

  return (
    <button
      onClick={toggle}
      aria-label={locale === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
      className="px-3 py-1 rounded-full border border-amber-500 text-amber-700 hover:bg-amber-50 focus:outline-none focus:ring-2 focus:ring-amber-400"
    >
      {locale === 'ar' ? 'English' : 'عربي'}
    </button>
  );
}
