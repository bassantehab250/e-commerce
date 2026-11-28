import { BrandType } from "@/api/types/product.type";
import Link from "next/link";

function BrandCard({ brand }: {brand:BrandType}) {
  return (
    <Link
      href={`/BrandDetails/${brand._id}`}
      className="group flex flex-col items-center rounded-3xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl bg-slate-50 p-4 transition-colors group-hover:bg-green-50">
        <div className="flex aspect-square w-full items-center justify-center bg-white p-3">
          {brand.image ? (
            <img
              src={brand.image}
              alt={brand.name}
              className="max-h-full max-w-full object-contain"
            />
          ) : (
            <span className="text-xl font-bold text-slate-800">
              {brand.name}
            </span>
          )}
        </div>
      </div>

      <h2 className="mt-4 text-center text-base font-semibold text-slate-800 transition-colors group-hover:text-green-600">
        {brand.name}
      </h2>
    </Link>
  );
}
export default function BrandsCards({
  brands,
}: {
  brands: BrandType[];
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-6">
        {brands.map((brand) => (
          <BrandCard key={brand._id} brand={brand} />
        ))}
      </div>
    </section>
  );
}

