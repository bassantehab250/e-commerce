
import { FaTags } from "react-icons/fa";
import PageHeader from "../_components/PageHeader/PageHeader";
import BrandsCards from "../_components/Brands/Brands";
import { getAllBrands } from "@/api/services/brand";

export default async function Brands() {

  //  call api in brand.ts
const allBrands =await getAllBrands()
  return (
    <main className="min-h-screen bg-slate-50">
      <PageHeader
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Brands" },
        ]}
        title="Top Brands"
        subtitle="Shop from your favorite brands"
        icon={FaTags}
        theme="purple"
      />

      <BrandsCards brands={allBrands??[]} />
    </main>
  );
}
