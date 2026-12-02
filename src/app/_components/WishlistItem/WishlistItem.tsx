import { WishlistItemProps } from "@/api/types/wishlist";
import { FaCartShopping, FaTrash } from "react-icons/fa6";

export default function WishlistItem({
  id,
  title,
  image,
  category,
  price,
  oldPrice,
  inStock,
  onRemove,
  onAddToCart,
}: WishlistItemProps) {
  return (
    <div className="grid items-center gap-4 px-5 py-5 md:grid-cols-[1fr_140px_140px_230px] md:px-6">
      {/* Product */}
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50 p-2">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-contain"
          />
        </div>
        <div className="min-w-0">
          <h3 className="font-medium text-slate-900">{title}</h3>
          <p className="mt-1 text-sm text-slate-400">{category}</p>
        </div>
      </div>

      {/* Price + status (one row on mobile, separate columns on desktop) */}
      <div className="flex items-center justify-between gap-4 md:contents">
        <div className="md:text-center">
          <p className="font-semibold text-slate-900">
            {price.toLocaleString()} EGP
          </p>
          {oldPrice && (
            <p className="text-xs text-slate-400 line-through">
              {oldPrice.toLocaleString()} EGP
            </p>
          )}
        </div>

        <div className="md:text-center">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
              inStock ? "bg-green-50 text-green-600" : "bg-red-50 text-red-500"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${inStock ? "bg-green-500" : "bg-red-500"}`}
            />
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 md:justify-center">
        <button
          onClick={() => onAddToCart(id)}
          disabled={!inStock}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50 md:flex-none"
        >
          <FaCartShopping className="text-xs" /> Add to Cart
        </button>
        <button
          aria-label="Remove from wishlist"
          onClick={() => onRemove?.(id)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
        >
          <FaTrash className="text-sm" />
        </button>
      </div>
    </div>
  );
}
