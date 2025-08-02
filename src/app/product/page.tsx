import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/app/types/product";

const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch("https://fakestoreapi.com/products", {
    next: { revalidate: 60 }, // ISR-like freshness
  });
  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }
  return res.json();
};

export const metadata = {
  title: "Shop - Home",
  description: "Browse products from our e-commerce showcase.",
};

export default async function ProductPage() {
  let products: Product[] = [];
  try {
    products = await fetchProducts();
  } catch (e) {
    console.error("Product fetch error:", e);
  }
  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Featured Products</h1>
      {products.length === 0 ? (
        <p className="text-center text-gray-500">Unable to load products.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}
