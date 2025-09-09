import ProductCard, { Product } from './ProductCard';

export default function CategorySection({ title, products }: { title: string; products: Product[] }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <h2 className="text-xl md:text-2xl font-semibold text-neutral-900 mb-5">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
