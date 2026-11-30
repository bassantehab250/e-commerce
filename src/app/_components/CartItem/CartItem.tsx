"use client";
import { useState } from "react";
import { removeProductFromCart, updateProductQuntity } from "@/actions/cart.action";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa6";
import { toast } from "sonner";
import { CartItemProps } from "@/api/types/cart.type";

export default function CartItem({ id, title, image, category, sku, price, count, onCartChange }: CartItemProps) {
  const [updating, setUpdating] = useState(false);
  const [removing,setRemoving]=useState(false)

  async function updateProduct(newCount: number) {
    setUpdating(true);
    const res = await updateProductQuntity(id, newCount);
    setUpdating(false);

    if (res.status === "success") {
      onCartChange(res.data); // refresh the page with the new cart
      toast.success("Cart updated", { position: "top-center" });
    } else {
      toast.error(res.message ?? "Something went wrong", { position: "top-center" });
    }
  }
async function removeProduct(id:string){
  setRemoving(true)
 const res = await removeProductFromCart(id)
 setRemoving(false)
 if (res.status === "success") {
    onCartChange(res.data);    
    toast.success("Product removed", { position: "top-center", duration: 2000 });
  } else {
    toast.error(res.message ?? "Something went wrong", { position: "top-center", duration: 2000 });
  }
}

  return (
    <article className="flex flex-col gap-5 rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:flex-row">
      {/* Image */}
      <div className="flex shrink-0 flex-row items-center gap-3 sm:flex-col">
        <div className="flex h-30 w-30 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={title} className="h-full w-full object-contain" />
        </div>
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col">
        <h3 className="text-lg font-medium text-slate-900">{title}</h3>

        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span className="rounded-md bg-green-50 px-2.5 py-1 text-green-700">{category}</span>
          <span>· SKU: {sku}</span>
        </div>

        <p className="mt-3 text-lg font-bold text-green-600">
          {price} EGP <span className="text-xs font-normal text-slate-400">per unit</span>
        </p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          {/* Quantity */}
          <div className="flex items-center rounded-lg border border-slate-200 p-1">
            <button
              aria-label="Decrease"
              disabled={count <= 1 || updating}
              onClick={() => updateProduct(count - 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
            >
              <FaMinus className="text-xs" />
            </button>
            <span className="w-10 text-center font-medium text-slate-900">{count}</span>
            <button
              aria-label="Increase"
              disabled={updating}
              onClick={() => updateProduct(count + 1)}
              className="flex h-8 w-8 items-center justify-center rounded-md bg-green-600 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaPlus className="text-xs" />
            </button>
          </div>

          {/* Total + remove */}
          <div className="flex items-end gap-4">
            <div className="text-right">
              <p className="text-xs text-slate-500">Total</p>
              <p className="text-2xl font-bold text-slate-900">
                {(price * count).toLocaleString()}
                <span className="ml-0.5 text-xs font-normal text-slate-400">EGP</span>
              </p>
            </div>
            <button
            disabled={removing}
             onClick={()=>{
              removeProduct(id)
            }} aria-label="Remove item" className="flex h-10 w-10 items-center justify-center rounded-lg border border-red-100 bg-red-50 text-red-500 hover:bg-red-100">
              <FaTrash className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}