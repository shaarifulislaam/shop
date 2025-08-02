"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import { Menu, X, ShoppingCart } from "lucide-react";
import { RootState } from "@/store";
import { useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.items);
  const cartItemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-black text-white px-6 py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          Shop
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 items-center">
          <Link
            href="/product"
            className={
              pathname === "/product" ? "text-blue-400 font-semibold" : ""
            }
          >
            Products
          </Link>
          <Link
            href="/orders"
            className={
              pathname === "/orders" ? "text-blue-400 font-semibold" : ""
            }
          >
            Orders
          </Link>
          <Link href="/cart" className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemCount > 99 ? "99+" : cartItemCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 space-y-4 flex flex-col  pt-3 pb-4">
          <Link
            href="/product"
            onClick={() => setMenuOpen(false)}
            className={
              pathname === "/product" ? "text-blue-400 font-semibold" : ""
            }
          >
            Products
          </Link>
          <Link
            href="/orders"
            onClick={() => setMenuOpen(false)}
            className={
              pathname === "/orders" ? "text-blue-400 font-semibold" : ""
            }
          >
            Orders
          </Link>
          <Link
            href="/cart"
            onClick={() => setMenuOpen(false)}
            className="relative w-fit"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItemCount > 99 ? "99+" : cartItemCount}
              </span>
            )}
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
