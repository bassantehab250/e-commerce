import PageHeader from "../_components/PageHeader/PageHeader";
import ProductCard from "../_components/ProductCard/ProductCard";
import { getAllProducts } from "@/api/services/routemisr.service";

export default async function Shop() {
  const products = await getAllProducts();

  return (
    <main className="min-h-screen bg-slate-50">

      <PageHeader
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Shop" },
        ]}
        title="All Products"
        subtitle="Explore our complete product collection"
      />

      <section className="mx-auto max-w-7xl px-2 py-8">
        <h2 className="px-4 text-slate-500">Showing 40 products</h2>
        <div className="grid grid-cols-2 p-4 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {products?.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </section>

    </main>
  );
}