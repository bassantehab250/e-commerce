import Link from "next/link";
import { FaBoxOpen, FaArrowRight } from "react-icons/fa6";

export default function EmptyCart() {
  return (
    <section className="flex flex-col items-center px-4 py-20 text-center">
      <span className="flex h-48 w-48 items-center justify-center rounded-full bg-slate-100 text-7xl text-slate-300">
        <FaBoxOpen />
      </span>

      <h2 className="mt-10 text-3xl font-bold text-slate-900">Your cart is empty</h2>
      <p className="mt-4 max-w-md text-lg text-slate-600">
        Looks like you haven&apos;t added anything to your cart yet. Start exploring our products!
      </p>

      <Link
        href="/shop"
        className="mt-8 flex items-center gap-3 rounded-xl bg-green-600 px-10 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition-transform hover:scale-105"
      >
        Start Shopping <FaArrowRight />
      </Link>
    </section>
  );
}