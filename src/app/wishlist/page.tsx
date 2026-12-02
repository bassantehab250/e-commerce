"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaHeart, FaArrowLeft } from "react-icons/fa6";
import { toast } from "sonner";
import {
  getLoggedUserWishlist,
  removeFromWishlist,
} from "@/actions/wishlist.actions";
import { ProductType } from "@/api/types/product.type";
import WishlistItem from "../_components/WishlistItem/WishlistItem";
import EmptyWishlist from "../_components/EmptyWishlist/EmptyWishlist";
import { addToCart } from "@/actions/cart.action";

const columns = ["Product", "Price", "Status", "Actions"];

export default function Wishlist() {
  const [items, setItems] = useState<ProductType[]>([]);
  const [loading, setLoading] = useState(true);

  async function getUserWishlist() {
    try {
      const res = await getLoggedUserWishlist();
      if (res.status === "success") setItems(res.data);
    } catch (error) {
      console.log("Wishlist Error:", error);
      toast.error("Failed to load wishlist");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getUserWishlist();
  }, []);

  async function removeItem(id: string) {
    try {
      const res = await removeFromWishlist(id);

      if (res.status === "success") {
        setItems((prevItems) => prevItems.filter((item) => item._id !== id));

        toast.success("Removed from wishlist", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Can't remove from wishlist",
        { position: "top-center" },
      );
    }
  }
  async function handleAddToCart(id: string) {
    try {
      const res = await addToCart(id);

      if (res.status === "success") {
        toast.success("Added to cart successfully", {
          position: "top-center",
        });
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to add product",
      );
    }
  }
  if (loading)
    return (
      <p className="py-20 text-center text-slate-500">
        Loading your wishlist...
      </p>
    );
  if (items.length === 0) return <EmptyWishlist />;

  return (
    <main>
      {/* Header */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-green-600">
              Home
            </Link>{" "}
            /<span className="text-slate-900">Wishlist</span>
          </nav>

          <div className="mt-4 flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl text-red-500">
              <FaHeart />
            </span>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">My Wishlist</h1>
              <p className="text-sm text-slate-500">
                {items.length} items saved
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="bg-slate-50 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="hidden grid-cols-[1fr_140px_140px_230px] bg-slate-50 px-6 py-4 text-sm text-slate-600 md:grid">
              {columns.map((col, i) => (
                <span key={col} className={i > 0 ? "text-center" : ""}>
                  {col}
                </span>
              ))}
            </div>

            <div className="divide-y divide-slate-100 border-t border-slate-100">
              {items.map((p) => (
                <WishlistItem
                  key={p._id}
                  id={p._id}
                  title={p.title}
                  image={p.imageCover}
                  category={p.category.name}
                  price={p.priceAfterDiscount ?? p.price}
                  oldPrice={p.priceAfterDiscount ? p.price : undefined}
                  inStock={p.quantity > 0}
                  onRemove={removeItem}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>

          <Link
            href="/shop"
            className="mt-6 inline-flex items-center gap-2 text-sm text-slate-600 hover:text-green-600"
          >
            <FaArrowLeft className="text-xs" /> Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}
