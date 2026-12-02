import Link from "next/link";
import { FaBoxOpen } from "react-icons/fa6";
import PageHeader from "@/app/_components/PageHeader/PageHeader";
import ProductCard from "@/app/_components/ProductCard/ProductCard";
import { getProducts } from "@/api/services/routemisr.service";
import { getSubcategory } from "@/api/services/Categories";

// app/products/page.tsx  ->  /products  and  /products?subcategory=<id>
export default async function ProductsPage(props: {
  searchParams: Promise<{ subcategory?: string }>;
}) {
  const { subcategory } = await props.searchParams; // id of the subcategory (if any)

  // two independent requests, run together
  const [subcategoryData, products] = await Promise.all([
    subcategory ? getSubcategory(subcategory) : undefined,
    getProducts(subcategory ? `?subcategory=${subcategory}` : ""),
  ]);

  const title = subcategoryData?.name ?? "All Products";

  return (
    <>
      <PageHeader
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: title },
        ]}
        title={title}
        subtitle={`${products.length} products`}
        icon={FaBoxOpen}
      />

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {products.length === 0 ? (
          <div className="py-16 text-center text-slate-600">
            <p className="text-lg">No products found here yet.</p>
            <Link href="/categories" className="mt-3 inline-block text-green-600 hover:underline">
              Back to Categories
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}