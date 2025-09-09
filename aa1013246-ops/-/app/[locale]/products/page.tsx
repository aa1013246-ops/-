import ProductCard from '@/components/ProductCard';

export const dynamic = 'force-static';

const products = [
  { id: 'p1', name: 'عاملة منزليه', price: '575.000 د.ك', image: '/products/p01.jpg' },
  { id: 'p2', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p02.jpg' },
  { id: 'p3', name: 'عاملة منزلية', price: '750.000 د.ك', image: '/products/p03.png', outOfStock: true },
  { id: 'p4', name: 'عاملة منزليه', price: '750.000 د.ك', image: '/products/p04.png' },
  { id: 'p5', name: 'سائق', price: '350.000 د.ك', image: '/products/p05.jpg' },
  { id: 'p6', name: 'طباخ', price: '350.000 د.ك', image: '/products/p06.jpg' }
];

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl md:text-3xl font-semibold text-amber-700 mb-6">جميع المنتجات</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </main>
  );
}
