import {useLocale, useTranslations} from 'next-intl';

export default function BusinessHours() {
  const t = useTranslations('hours');
  const locale = useLocale();
  const isAr = locale === 'ar';
  const days: Array<{key: string; label: string; time?: string}> = [
    { key: 'mon', label: t('days.mon'), time: isAr ? '2–9:30م' : '2–9:30 PM' },
    { key: 'tue', label: t('days.tue'), time: isAr ? '2–9:30م' : '2–9:30 PM' },
    { key: 'wed', label: t('days.wed'), time: isAr ? '2–9:30م' : '2–9:30 PM' },
    { key: 'thu', label: t('days.thu'), time: isAr ? '2–9:30م' : '2–9:30 PM' },
    { key: 'fri', label: t('days.fri') },
    { key: 'sat', label: t('days.sat'), time: isAr ? '3–9:30م' : '3–9:30 PM' },
    { key: 'sun', label: t('days.sun'), time: isAr ? '2–9:30م' : '2–9:30 PM' }
  ];
  return (
    <section className="mt-8">
      <h2 className="text-xl font-semibold text-amber-700 mb-3">{t('title')}</h2>
      <ul className="divide-y divide-neutral-200 rounded-lg border border-neutral-200 overflow-hidden">
        {days.map((d) => (
          <li key={d.key} className="flex items-center justify-between px-4 py-2 text-sm md:text-base">
            <span>{d.label}</span>
            <span className="text-neutral-700">{d.time ?? t('closed')}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
