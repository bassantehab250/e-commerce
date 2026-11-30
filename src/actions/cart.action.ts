"use server";

import { getMyToken } from "@/utilities";
export async function addToCart(productId: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "POST",
    headers: {
      token,
      "content-type": "application/json",
    },
    body: JSON.stringify({ productId }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to add product to cart");
  }

  return data;
}
/*
===========================================================>
*/ 
export async function getLoggedUserCart() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "GET",
    headers: {
      token,
      "content-type": "application/json",
    }
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to add product to cart");
  }

  return data;
}
/*
===========================================================>
*/ 
export async function updateProductQuntity(productId:string,count:number) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "PUT",
    headers: {
      token,
      "content-type": "application/json",
    },
    body:JSON.stringify({
      count:count
    })
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to add product to cart");
  }

  return data;
}
/*
===========================================================>
*/ 
export async function removeProductFromCart(productId:string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`, {
    method: "DELETE",
    headers: {
      token,
      "content-type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to remove product to cart");
  }

  return data;
}
/*
===========================================================>
*/ 
export async function clearAllCartProduct() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
    method: "DELETE",
    headers: {
      token,
      "content-type": "application/json",
    },
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to remove all product from cart");
  }

  return data;
}