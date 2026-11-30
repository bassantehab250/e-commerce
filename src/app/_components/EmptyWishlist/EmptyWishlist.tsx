import Link from "next/link";
import { FaRegHeart, FaArrowRight } from "react-icons/fa6";

export default function EmptyWishlist() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-16 text-center">
      <span className="flex h-28 w-28 items-center justify-center rounded-3xl bg-slate-100 text-5xl text-slate-400">
        <FaRegHeart />
      </span>

      <h2 className="mt-10 text-3xl font-bold text-slate-900">Your wishlist is empty</h2>
      <p className="mt-3 text-lg text-slate-600">
        Browse products and save your favorites here. Sign in to sync your wishlist across devices.
      </p>

      <div className="mt-8 w-full space-y-4">
        <Link
          href="/shop"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 py-4 text-lg font-semibold text-white hover:bg-green-700"
        >
          Browse Products <FaArrowRight />
        </Link>
        <Link
          href="/login"
          className="flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white py-4 text-lg font-semibold text-slate-800 hover:bg-slate-50"
        >
          Sign In
        </Link>
      </div>
    </section>
  );
}