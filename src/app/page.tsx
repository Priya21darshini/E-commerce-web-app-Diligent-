import { ProductCard } from '@/components/ProductCard';
import { mockProducts } from '@/lib/products';
import type { Product } from '@/lib/types';

export default function Home() {
  const products: Product[] = mockProducts;

  return (
    <div className="container mx-auto px-4">
      <header className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-primary">
          ShopSphere
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Discover our exclusive collection of hand-crafted items and unique finds.
        </p>
      </header>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}