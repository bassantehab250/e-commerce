
"use client";

import { useRef } from "react";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import { ProductType } from "@/api/types/product.type";
import ProductCard from "./../../_components/ProductCard/ProductCard";

type Props = {
  products: ProductType[];
};

export default function RelatedProducts({ products }: Props) {
  const sliderRef = useRef<HTMLDivElement>(null);

  function handleScroll(direction: "left" | "right") {
    if (!sliderRef.current) return;

    sliderRef.current.scrollBy({
      left: direction === "right" ? 300 : -300,
      behavior: "smooth",
    });
  }

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between">
        <h2 className="border-l-4 border-green-600 pl-3 text-2xl font-bold text-slate-900">
          You May Also <span className="text-green-600">Like</span>
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => handleScroll("left")}
            aria-label="Previous products"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 hover:bg-green-600 hover:text-white"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={() => handleScroll("right")}
            aria-label="Next products"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 hover:bg-green-600 hover:text-white"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="mt-6 flex gap-4 overflow-auto scroll-smooth pb-5"
      >
        {products.map((product) => (
          <Link
            href={`/productdetails/${product.id}`}
            key={product.id}
            className="w-[75%] shrink-0 sm:w-[45%] md:w-[32%] lg:w-[24%]"
          >
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </section>
  );
}
