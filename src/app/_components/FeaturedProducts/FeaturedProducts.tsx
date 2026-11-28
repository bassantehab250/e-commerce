import { getAllProducts } from "@/api/services/routemisr.service";
import React from "react";
import ProductCard from "../ProductCard/ProductCard";
import Link from "next/link";

export default async function FeaturedProducts() {
  // call api in service file
  const allProucts = await getAllProducts();
  // console.log("dataaaaaa", allProucts);
  return (
    <>
      <h1 className="relative ml-8 flex items-center pl-4 text-3xl font-bold text-slate-900 before:absolute before:left-0 before:h-8 before:w-1.5 before:rounded-full before:bg-gradient-to-b before:from-emerald-400 before:to-emerald-800">
        Featured <span className="ml-1.5 text-emerald-600">Products</span>
      </h1>
      <div className="flex flex-wrap p-4 mx-auto my-6">
        {allProucts?.map((product) => (
          <Link
            href={`/productdetails/${product.id}`}
            key={product.id}
            className="flex w-full p-2 md:w-1/4 lg:w-1/5"
          >
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </>
  );
}
