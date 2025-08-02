"use client";

import { Product } from "@/app/types/product";
import { useCart } from "@/hooks/useCart";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  product: Product;
}

export function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();
  const [adding, setAdding] = useState(false);
  const router = useRouter();

  const handleAdd = () => {
    setAdding(true);
    addToCart(product, 1);
    setTimeout(() => {
      setAdding(false);
      router.push("/cart");
    }, 300);
  };

  return (
    <button
      onClick={handleAdd}
      disabled={adding}
      className="bg-green-600 cursor-pointer text-white px-6 py-3 rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-60"
    >
      {adding ? "Adding..." : "Add to Cart"}
    </button>
  );
}
