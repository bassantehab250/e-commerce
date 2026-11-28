import { notFound } from "next/navigation";
import { getCategory } from "@/api/services/Categories";
import PageHeader from "@/app/_components/PageHeader/PageHeader";
import SubCategories from "@/app/_components/SubCategories/SubCategories";

export default async function CategoryDetails(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params; // category id from the URL

  const myCategory = await getCategory(id);
  if (!myCategory) notFound();

  return (
    <>
      <PageHeader
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: myCategory.name },
        ]}
        title={myCategory.name}
        subtitle="Choose a subcategory to browse products"
        image={myCategory.image}
      />

      <SubCategories id={id} categoryName={myCategory.name} />
    </>
  );
}