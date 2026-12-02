
"use server";

import { checkoutSchemaType } from "@/schemas/checkout.schema";
import { getMyToken, getUserId } from "@/utilities";

export async function onlinePayment(
  cartId: string,
  url: string = process.env.NEXTAUTH_URL!,
  formValues: Omit<checkoutSchemaType,"paymentMethod">,
) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${url}`,
    {
      method: "POST",
      headers: {
        token,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: formValues,
      }),
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create checkout session");
  }

  return data;
}
/*
===================================================================>
*/ 
// Create Cash Order
export async function createCashOrder(
  cartId: string,
  formValues: Omit<checkoutSchemaType,"paymentMethod">,
) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Please Login first...");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
    {
      method: "POST",
      headers: {
        token,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        shippingAddress: formValues,
      }),
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create cash order");
  }

  return data;
}
/*
===================================================================>
*/ 

export async function getUserOrders() {
  const token = await getMyToken();
  const userId = await getUserId();

  if (!token) {
    throw new Error("Please Login first...");
  }

  if (!userId) {
    throw new Error("User ID not found. Please login again.");
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`,
    {
      method: "GET",
      headers: { token },
      cache: "no-store",
    },
  );

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to get user orders");
  }

  return data;
}
