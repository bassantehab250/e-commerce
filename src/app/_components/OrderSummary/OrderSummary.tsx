import Link from "next/link";
import { FaBagShopping, FaTruck, FaTag, FaLock, FaShieldHalved, FaArrowLeft } from "react-icons/fa6";

export default function OrderSummary({ itemsCount, subtotal ,cartId }: { itemsCount: number; subtotal: number ;cartId:string}) {
  return (
    <aside className="h-fit overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
      {/* Header */}
      <div className="bg-linear-to-r from-green-600 to-green-700 px-6 py-5 text-white">
        <h2 className="flex items-center gap-3 text-xl font-bold">
          <FaBagShopping /> Order Summary
        </h2>
        <p className="mt-1 text-sm text-white/90">{itemsCount} items in your cart</p>
      </div>

      <div className="p-6">
        {/* Free shipping */}
        <div className="flex items-center gap-3 rounded-lg bg-green-50 p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
            <FaTruck />
          </span>
          <div className="text-sm">
            <p className="font-semibold text-green-700">Free Shipping!</p>
            <p className="text-green-600">You qualify for free delivery</p>
          </div>
        </div>

        {/* Totals */}
        <dl className="mt-5 space-y-3 text-slate-700">
          <div className="flex justify-between">
            <dt>Subtotal</dt>
            <dd className="text-slate-900">{subtotal.toLocaleString()} EGP</dd>
          </div>
          <div className="flex justify-between">
            <dt>Shipping</dt>
            <dd className="font-medium text-green-600">FREE</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
          <span className="font-semibold text-slate-900">Total</span>
          <span className="text-3xl font-bold text-slate-900">
            {subtotal.toLocaleString()}
            <span className="ml-1 text-xs font-normal text-slate-400">EGP</span>
          </span>
        </div>

        {/* Actions */}
        <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 py-3 text-sm text-slate-700 hover:border-green-500 hover:text-green-600">
          <FaTag /> Apply Promo Code
        </button>

        <Link href={`/checkout/${cartId}`} className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3.5 font-medium text-white shadow-lg shadow-green-600/30 hover:bg-green-700">
          <FaLock className="text-sm" /> Secure Checkout
        </Link>

        <div className="mt-4 flex items-center justify-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><FaShieldHalved className="text-green-600" /> Secure Payment</span>
          <span className="h-3 w-px bg-slate-200" />
          <span className="flex items-center gap-1.5"><FaTruck className="text-blue-500" /> Fast Delivery</span>
        </div>

        <Link href="/shop" className="mt-6 flex items-center justify-center gap-2 text-sm text-green-600 hover:underline">
          <FaArrowLeft className="text-xs" /> Continue Shopping
        </Link>
      </div>
    </aside>
  );
}