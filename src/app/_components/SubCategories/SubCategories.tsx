import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaFolderOpen } from "react-icons/fa6";
import { getSubcategories } from "@/api/services/Categories";

// call api in service file
export default async function SubCategories({ id, categoryName }: { id: string; categoryName?: string }) {
  const subcategories = await getSubcategories(id);

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link href="/categories" className="inline-flex items-center gap-3 text-slate-600 hover:text-green-600">
        <FaArrowLeft /> Back to Categories
      </Link>
      
{/* problem her in subcategories i put ?  */}



      <h2 className="mt-6 text-xl font-bold text-slate-900">
        {subcategories?.length} Subcategories in {categoryName}
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {subcategories?.map(({ _id, name }) => (
          <Link
            key={_id}
            href={`/products?subcategory=${_id}`}
            className="group rounded-2xl border border-transparent bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-green-100"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-50 text-2xl text-green-600">
              <FaFolderOpen />
            </span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900 group-hover:text-green-600">{name}</h3>
            <span className="mt-3 hidden items-center gap-2 text-green-600 group-hover:flex">
              Browse Products <FaArrowRight className="text-sm" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}