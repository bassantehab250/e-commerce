import { CategoryType, Subcategory } from "@/api/types/product.type";

const API = "https://ecommerce.routemisr.com/api/v1";

async function get<T>(path: string): Promise<T | undefined> {
  try {
    const res = await fetch(`${API}${path}`);
    const data = await res.json();
    return data.data;
  } catch {
    return undefined;
  }
}

// Get All Categories
export const getAllCategories = () => get<CategoryType[]>("/categories");

// Get specific category
export const getCategory = (id: string) => get<CategoryType>(`/categories/${id}`);

// Get All SubCategories On Category
export const getSubcategories = (categoryId: string) =>
  get<Subcategory[]>(`/categories/${categoryId}/subcategories`);

// Get specific SubCategory
export const getSubcategory = (id: string) => get<Subcategory>(`/subcategories/${id}`);