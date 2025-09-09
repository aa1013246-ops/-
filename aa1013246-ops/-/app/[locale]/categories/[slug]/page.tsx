import CategorySection from '@/components/CategorySection';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';

const data: Record<string, { title: string; products: { id: string; name: string; price: string; image: string; outOfStock?: boolean }[] }> = {
  'philippines-ethiopia': {
    title: 'الفلبين و اثيوبيا',
    products: [
      { id: 'p1', name: 'عاملة منزليه', price: '575.000 د.ك', image: '/products/p01.jpg' },
      { id: 'p2', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p02.jpg' }
    ]
  },
  'sri-lanka-india': {
    title: 'سيريلانكا و الهند',
    products: [
      { id: 'p3', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p03.png', outOfStock: true },
      { id: 'p4', name: 'عاملة منزليه', price: '750.000 د.ك', image: '/products/p04.png' }
    ]
  },
  'driver-cook': {
    title: 'السائق و الطباخ',
    products: [
      { id: 'p5', name: 'سائق', price: '350.000 د.ك', image: '/products/p05.jpg' },
      { id: 'p6', name: 'طباخ', price: '350.000 د.ك', image: '/products/p06.jpg' }
    ]
  }
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = data[params.slug];
  if (!cat) return notFound();
  return (
    <main>
      <CategorySection title={cat.title} products={cat.products} />
    </main>
  );
}
