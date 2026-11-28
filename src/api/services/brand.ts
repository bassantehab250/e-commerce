import { BrandType, ProductType } from "../types/product.type";

export async function getAllBrands(): Promise<BrandType[] | undefined> {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/brands`);
    const data = await res.json();
    // console.log("dataaaaaaaaa",data.data)
    return data.data;
  } catch (err) {
    return undefined;
  }
}
/*
===========================================================================>
*/ 

  export async function getSingleBrands(id:string): Promise<BrandType | undefined> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/brands/${id}`,
      );
      const data = await res.json();
      // console.log("dataaaaaaaaa",data.data)
      return data.data;
    } catch {
      return undefined;
    }
  }
/*
===========================================================================>
*/   
  export async function getBrandProducts(id:string): Promise<ProductType[]> {
    try {
      const res = await fetch(
        `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`,
      );
      const data = await res.json();
      return data.data ?? [];
    } catch {
      return [];
    }
  }