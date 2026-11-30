"use server"
import { getMyToken } from "@/utilities";

export async function getLoggedUserWishlist() {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist`, {
    method: "GET",
    headers: {
      token,
      "content-type": "application/json",
    },
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to add product to wishlist");
  }

  return data;
}
/*
=============================================================>
*/ 
export async function addToWishlist(productId: string) {
  const token = await getMyToken();

  if (!token) throw new Error("Please Login first...");

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v1/wishlist",
    {
      method: "POST",
      headers: {
        token,
        "content-type": "application/json",
      },
      body: JSON.stringify({ productId }),
    }
  );

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to add product");
  }

  return data;
}
/*
==============================================================>
*/ 
export async function removeFromWishlist(productId: string) {
  const token = await getMyToken();
  if (!token) throw new Error("Please Login first...");

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`, {
    method: "DELETE",
    headers: { token },
  });
  return res.json();
}