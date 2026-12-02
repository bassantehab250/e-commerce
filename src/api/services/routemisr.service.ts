import {ProductType } from "../types/product.type";
// product types in types file
export async function getAllProducts(): Promise<ProductType[] | undefined> {
  "use cache";
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products`);
    const data = await res.json();
    //console.log("dataaaaaa",data.data)
    return data.data;
  } catch (err) {
    return undefined;
  }
}
/*
===============================================================================>
*/
export async function getSingleProduct(
  id: string,
): Promise<ProductType | undefined> {
  try {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    );

    const data = await res.json();
    // console.log("dataaaaaaaaa",data.data)
    return data.data;
  } catch (err) {
    return undefined;
  }
}
/*
===============================================================================>
*/
export async function getProducts(query = ""): Promise<ProductType[]> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products${query}`);
    const data = await res.json();
    return data.data ?? [];
  } catch {
    return [];
  }
}