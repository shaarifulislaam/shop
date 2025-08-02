import { Product } from "@/app/types/product";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import React from "react";
import { AddToCartButton } from "@/components/AddToCartButton";

interface Params {
  id: string;
}

const fetchProduct = async (id: string): Promise<Product> => {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    next: { revalidate: 120 },
  });
  if (!res.ok) {
    throw new Error("Product fetch failed");
  }
  return res.json();
};

export async function generateStaticParams() {
  const res = await fetch("https://fakestoreapi.com/products");
  if (!res.ok) {
    return [];
  }
  const products: Product[] = await res.json();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  try {
    const product = await fetchProduct(params.id);
    return {
      title: `${product.title} | Shop`,
      description: product.description.slice(0, 160),
      openGraph: {
        title: `${product.title} | Shop `,
        description: product.description.slice(0, 160),
        images: [
          {
            url: product.image,
            alt: product.title,
          },
        ],
      },
      twitter: {
        title: `${product.title} | Shop `,
        description: product.description.slice(0, 160),
        images: [product.image],
      },
    };
  } catch {
    return {
      title: "Product Not Found",
      description: "The requested product could not be loaded.",
    };
  }
}

export default async function ProductPage({ params }: { params: Params }) {
  let product: Product;
  try {
    product = await fetchProduct(params.id);
  } catch (e) {
    notFound();
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="w-full h-96 relative">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain transition-transform duration-300 ease-in-out hover:scale-110"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <p className="text-gray-600 mb-4 capitalize">{product.category}</p>
          <p className="text-3xl font-semibold mb-4">
            ${product.price.toFixed(2)}
          </p>
          <p className="mb-6">{product.description}</p>
          <div className="flex items-center gap-4 mb-4">
            <AddToCartButton product={product} />
            <span className="text-sm text-gray-500">
              Rating: {product.rating.rate} ({product.rating.count} reviews)
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
