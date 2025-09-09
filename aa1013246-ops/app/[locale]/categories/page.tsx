import Link from 'next/link';

export const dynamic = 'force-static';

const cats = [
  { slug: 'philippines-ethiopia', name: 'الفلبين و اثيوبيا' },
  { slug: 'sri-lanka-india', name: 'سيريلانكا و الهند' },
  { slug: 'driver-cook', name: 'السائق و الطباخ' }
];

export default function CategoriesIndex() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-amber-700 mb-6">جميع التصنيفات</h1>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {cats.map((c) => (
          <li key={c.slug} className="rounded-lg border border-neutral-200 p-4 hover:shadow-md transition">
            <Link href={`/categories/${c.slug}`} className="block">{c.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
