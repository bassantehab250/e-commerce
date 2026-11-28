"use client";

import { addToCart } from "@/actions/cart.action";
import { FaCartShopping, FaPlus } from "react-icons/fa6";
import { toast } from "sonner";
export default function AddToCartButton({
  productId,
  variant = "icon",
}: {
  productId: string;
  variant?: "icon" | "full";
}) {
  async function handleAdd() {
    // your logic here (use productId)
   const res = await addToCart(productId);
   async function handleAdd() {
  try {
    const res = await addToCart(productId);

    toast.success(res.message, {
      position: "top-center",
      duration: 3000,
    });
  } catch (error) {
    toast.error(
      error instanceof Error ? error.message : "Something went wrong"
    );
  }
}
//    console.log(res)
  }

  // Product card: round green "+" button
  if (variant === "icon") {
    return (
      <button
        aria-label="Add to cart"
        onClick={(e) => {
          e.preventDefault();
          handleAdd();
        }}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-green-600 text-white transition-colors hover:bg-green-700"
      >
        <FaPlus />
      </button>
    );
  }

  // Product details: full "Add to Cart" button
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        handleAdd();
      }}
      className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3.5 font-medium text-white shadow-lg shadow-green-600/30 hover:bg-green-700"
    >
      <FaCartShopping /> Add to Cart
    </button>
  );
}
