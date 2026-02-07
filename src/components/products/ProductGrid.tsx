import { ProductCard } from "./ProductCard";

interface Product {
  id: string;
  name: string;
  product_code: string;
  category_id: string | null;
  is_new: boolean;
  images: string[];
  categories?: {
    name: string;
  } | null;
}

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
}

export function ProductGrid({ products, loading }: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="aspect-square rounded-xl bg-muted" />
            <div className="mt-4 space-y-2">
              <div className="h-3 w-16 rounded bg-muted" />
              <div className="h-5 w-full rounded bg-muted" />
              <div className="h-3 w-24 rounded bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="mb-4 text-6xl">📦</span>
        <h3 className="mb-2 font-display text-xl font-semibold text-foreground">No products found</h3>
        <p className="text-muted-foreground">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          productCode={product.product_code}
          category={product.categories?.name || "Uncategorized"}
          image={product.images?.[0]}
          isNew={product.is_new}
        />
      ))}
    </div>
  );
}
