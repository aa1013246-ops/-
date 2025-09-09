import {createLocalizedPathnamesNavigation, Pathnames} from 'next-intl/navigation';

export const locales = ['ar', 'en'] as const;
export const defaultLocale = 'ar' as const;
export const localePrefix = 'always';

export const pathnames: Pathnames<(typeof locales)[number]> = {
  '/': '/',
  '/contact': '/contact',
};

export const {Link, redirect, usePathname, useRouter, getPathname} =
  createLocalizedPathnamesNavigation({locales, localePrefix, pathnames});
