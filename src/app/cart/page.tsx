"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaCartShopping, FaArrowLeft, FaTrash } from "react-icons/fa6";
import CartItem from "../_components/CartItem/CartItem";
import OrderSummary from "../_components/OrderSummary/OrderSummary";
import EmptyCart from "../_components/EmptyCart/EmptyCart";
import { getLoggedUserCart } from "@/actions/cart.action";

// shape of the cart that comes back from the API
interface CartProduct {
  _id: string;
  count: number;
  price: number;
  product: {
    id: string;
    title: string;
    imageCover: string;
    category: { name: string };
  };
}

interface CartData {
  totalCartPrice: number;
  products: CartProduct[];
}

export default function Cart() {
  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);

  async function getUserCart() {
    const res = await getLoggedUserCart();
    if (res.status === "success") {
      setCart(res.data);
    }
    setLoading(false);
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (loading) return <p className="py-20 text-center text-slate-500">Loading your cart...</p>;
  if (!cart || cart.products.length === 0) return <EmptyCart />;

  const itemsCount = cart.products.reduce((sum, p) => sum + p.count, 0);

  return (
    <main className="mx-auto max-w-7xl px-2 py-4 sm:px-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-green-600">Home</Link> /
        <span className="text-slate-900">Shopping Cart</span>
      </nav>

      {/* Title */}
      <div className="mt-4 flex items-center gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
          <FaCartShopping />
        </span>
        <h1 className="text-4xl font-bold text-slate-900">Shopping Cart</h1>
      </div>
      <p className="mt-2 text-slate-600">
        You have <span className="font-semibold text-green-600">{itemsCount} items</span> in your cart
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
        {/* Items */}
        <div>
          <div className="space-y-4">
            {cart.products.map(({ _id, count, price, product }) => (
              <CartItem
                key={_id}
                id={product.id}
                title={product.title}
                image={product.imageCover}
                category={product.category.name}
                sku={product.id.slice(-6).toUpperCase()}
                price={price}
                count={count}
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 text-sm">
            <Link href="/shop" className="flex items-center gap-2 text-green-600 hover:underline">
              <FaArrowLeft className="text-xs" /> Continue Shopping
            </Link>
            <button className="flex items-center gap-2 text-slate-500 hover:text-red-500">
              <FaTrash className="text-xs" /> Clear all items
            </button>
          </div>
        </div>

        {/* Summary */}
        <OrderSummary itemsCount={itemsCount} subtotal={cart.totalCartPrice} />
      </div>
    </main>
  );
}