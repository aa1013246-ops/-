import Image from 'next/image';

export type Product = {
  id: string;
  name: string;
  price: string;
  image: string;
  outOfStock?: boolean;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group rounded-lg border border-neutral-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="relative aspect-square">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw" />
        {product.outOfStock && (
          <span className="absolute top-2 start-2 text-xs bg-neutral-900/80 text-white px-2 py-1 rounded">نفدت الكمية</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm text-neutral-800 mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-amber-700 font-semibold">{product.price}</p>
        <button className="mt-2 w-full rounded-md border border-amber-500 text-amber-700 py-2 text-sm hover:bg-amber-50" aria-disabled>
          اضف للسلة
        </button>
      </div>
    </div>
  );
}
