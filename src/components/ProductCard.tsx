import Link from "next/link";

import Image from "next/image";
import { Product } from "@/app/types/product";

interface Props {
  product: Product;
}

export function ProductCard({ product }: Props) {
  return (
    <div className="bg-white border rounded-2xl shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <div className="relative overflow-hidden w-full h-48 flex-shrink-0 mb-4">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="transition-transform duration-300 ease-in-out hover:scale-110 object-contain cursor-pointer"
          priority={false}
        />
      </div>
      <div className="flex-1 flex flex-col">
        <h3 className="text-sm text-black font-medium line-clamp-2 mb-1">
          {product.title}
        </h3>
        <p className="text-lg font-semibold text-black mb-2">
          ${product.price.toFixed(2)}
        </p>
        <div className="mt-auto">
          <Link
            href={`/product/${product.id}`}
            className="inline-block w-full text-center  bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-md transition"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
