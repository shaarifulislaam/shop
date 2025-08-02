"use client";

import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store";
import { setQuantity, removeItem, clearCart } from "@/store/cartSlice";
import Link from "next/link";

export default function CartPage() {
  const dispatch = useAppDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);

  if (items.length === 0) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
        <p className="mb-6">Your cart is empty.</p>
        <Link href="/product" className="text-blue-600 underline">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>

      <div className="space-y-4">
        {items.map((it) => (
          <div
            key={it.id}
            className="flex flex-col md:flex-row items-center gap-4 border p-4 rounded-lg"
          >
            <div className="w-24 h-24 relative flex-shrink-0">
              <img
                src={it.image}
                alt={it.title}
                className="object-contain w-full h-full"
              />
            </div>
            <div className="flex-1">
              <h2 className="font-medium">{it.title}</h2>
              <p className="text-sm text-gray-600">${it.price.toFixed(2)}</p>
              <div className="mt-2 flex items-center gap-2">
                <label className="text-sm">Qty:</label>
                <input
                  type="number"
                  min={1}
                  value={it.quantity}
                  onChange={(e) =>
                    dispatch(
                      setQuantity({
                        id: it.id,
                        quantity: parseInt(e.target.value, 10) || 1,
                      })
                    )
                  }
                  className="w-16 border rounded px-2 py-1"
                />
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="font-semibold">
                ${(it.price * it.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => dispatch(removeItem(it.id))}
                className="text-red-600 cursor-pointer text-sm underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <p className="text-lg">
            Subtotal:{" "}
            <span className="font-semibold">${subtotal.toFixed(2)}</span>
          </p>
        </div>

        <div className="flex gap-4 flex-wrap">
          <Link href="/product" className="px-4 py-2 border rounded">
            Continue Shopping
          </Link>

          <button
            onClick={() => dispatch(clearCart())}
            className="px-4 py-2 cursor-pointer border rounded "
          >
            Clear Cart
          </button>

          <Link
            href="/checkout"
            className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </main>
  );
}
