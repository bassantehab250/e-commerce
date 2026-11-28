import { getBrandProducts, getSingleBrands } from "@/api/services/brand";
import ProductCard from "@/app/_components/ProductCard/ProductCard";
import Link from "next/link";
import { FaFilter, FaXmark } from "react-icons/fa6";

export default async function BrandDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

// call api in brand.ts
  const brand = await getSingleBrands(id);
  const products = await getBrandProducts(id);

  return (
    <main>
      <div className="p-5">
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2"><span><FaFilter /></span><h2>Active Filters:</h2></div>
        <Link
          href="/brands"
          className="inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2 text-sm font-medium text-violet-700 hover:bg-purple-200"
        >
          {brand?.name}
          <FaXmark />
        </Link>

        <Link
          href="/products"
          className="text-sm font-medium text-slate-500 underline underline-offset-4 transition-colors hover:text-green-600"
        >
          Clear All
        </Link>
      </div>
      <div className="grid p-4 grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      </div>
    </main>
  );
}
