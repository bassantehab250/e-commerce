"use client";

import { addToWishlist } from "@/actions/wishlist.actions";
import { FaRegHeart } from "react-icons/fa6";
import { toast } from "sonner";

export default function AddToWishlistButton({
  productId,
  variant = "full",
}: {
  productId: string;
  variant?: "icon" | "full";
}) {
  async function handleAdd() {
    try {
      const res = await addToWishlist(productId);
      toast.success(res.message || "Added to wishlist", { position: "top-center" });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong", {
        position: "top-center",
      });
    }
  }

  // Product card: heart button
  if (variant === "icon") {
    return (
      <button
        aria-label="Add to wishlist"
        onClick={(e) => {
          e.preventDefault();
          handleAdd();
        }}
        className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-700 shadow-sm transition-colors hover:text-green-600"
      >
        <FaRegHeart />
      </button>
    );
  }

  // Product details: Add to Wishlist button
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        handleAdd();
      }}
      className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 py-3 hover:border-green-600 hover:text-green-600"
    >
      <FaRegHeart /> Add to Wishlist
    </button>
  );
}