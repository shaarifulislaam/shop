// src/app/checkout/page.tsx
"use client";

import { useState, FormEvent } from "react";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "@/store";
import { clearCart } from "@/store/cartSlice";
import { addOrder } from "@/store/orderSlice";
import { v4 as uuidv4 } from "uuid";
import Link from "next/link";

interface FormValues {
  fullName: string;
  address: string;
  phone: string;
}

export default function CheckoutPage() {
  const dispatch = useAppDispatch();
  const cartItems = useSelector((s: RootState) => s.cart.items);

  const [form, setForm] = useState<FormValues>({
    fullName: "",
    address: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Partial<FormValues>>({});
  const [submitted, setSubmitted] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderItems, setOrderItems] = useState<typeof cartItems>([]); // store cart items locally

  const total = cartItems.reduce((sum, it) => sum + it.price * it.quantity, 0);

  const validate = (): boolean => {
    const e: Partial<FormValues> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.address.trim()) e.address = "Shipping address is required";
    if (!form.phone.trim()) e.phone = "Phone number is required";
    else if (!/^\+?[\d\s\-]{7,15}$/.test(form.phone.trim()))
      e.phone = "Invalid phone format";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (cartItems.length === 0) {
      alert("Cart is empty");
      return;
    }

    const newOrderId = uuidv4();
    dispatch(
      addOrder({
        id: newOrderId,
        fullName: form.fullName.trim(),
        address: form.address.trim(),
        phone: form.phone.trim(),
        items: cartItems,
        total: parseFloat(total.toFixed(2)),
        createdAt: new Date().toISOString(),
      })
    );

    setOrderItems(cartItems); // Save items before clearing
    dispatch(clearCart());
    setOrderId(newOrderId);
    setSubmitted(true);
  };

  if (submitted && orderId) {
    const totalOrder = orderItems.reduce(
      (sum, it) => sum + it.price * it.quantity,
      0
    );

    return (
      <main className="max-w-2xl mx-auto px-4 py-10">
        <div className="bg-[#ccc4c4] text-black p-8 rounded-lg ">
          <h1 className="text-2xl font-bold mb-4">Thank You!</h1>
          <p className="mb-2">
            Your order <span className="font-mono">{orderId}</span> has been
            placed.
          </p>
          <p className="mb-4">We’ll ship to:</p>
          <div className="border p-4 rounded mb-4">
            <p>
              <strong>Name:</strong> {form.fullName}
            </p>
            <p>
              <strong>Address:</strong> {form.address}
            </p>
            <p>
              <strong>Phone:</strong> {form.phone}
            </p>
          </div>
          <p className="mb-2">
            <strong>Order Summary:</strong>
          </p>
          <ul className="list-disc pl-5 mb-4 space-y-1">
            {orderItems.map((it) => (
              <li key={it.id}>
                {it.title} x {it.quantity} — $
                {(it.price * it.quantity).toFixed(2)}
              </li>
            ))}
          </ul>
          <p className="font-semibold">Total: ${totalOrder.toFixed(2)}</p>
          <Link
            href="/product"
            className="mt-6 inline-block px-6 py-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-4 rounded-md transition"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      {cartItems.length === 0 && (
        <p className="mb-4 text-red-600">
          Your cart is empty. Add items before checking out.
        </p>
      )}
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label className="block font-medium mb-1" htmlFor="fullName">
            Full Name
          </label>
          <input
            id="fullName"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full border rounded px-3 py-2"
            required
          />
          {errors.fullName && (
            <p className="text-sm text-red-600 mt-1">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label className="block font-medium mb-1" htmlFor="address">
            Shipping Address
          </label>
          <textarea
            id="address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full border rounded px-3 py-2"
            required
          />
          {errors.address && (
            <p className="text-sm text-red-600 mt-1">{errors.address}</p>
          )}
        </div>

        <div>
          <label className="block font-medium mb-1" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full border rounded px-3 py-2"
            required
          />
          {errors.phone && (
            <p className="text-sm text-red-600 mt-1">{errors.phone}</p>
          )}
        </div>

        <div className="pt-4 border-t">
          <p className="text-lg mb-2">
            Order Total:{" "}
            <span className="font-semibold">${total.toFixed(2)}</span>
          </p>
          <button
            type="submit"
            disabled={cartItems.length === 0}
            className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 disabled:opacity-50"
          >
            Place Order
          </button>
        </div>
      </form>
    </main>
  );
}
