"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaBagShopping,
  FaCalendarDays,
  FaLocationDot,
  FaBox,
  FaChevronDown,
  FaChevronUp,
  FaCreditCard,
  FaMoneyBillWave,
  FaTruck,
  FaArrowLeft,
  FaPhone,
  FaShirt,
} from "react-icons/fa6";
import { getUserOrders } from "@/actions/checkout.action";

type OrderProduct = {
  id: string;
  title: string;
  count: number;
  price: number;
};
type Order = {
  id: string;
  date: string;
  status: string;
  payment: string;
  itemsCount: number;
  total: number;
  city: string;
  address: string;
  phone: string;
  products: OrderProduct[];
};
export default function MyOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function getOrders() {
  try {
    setLoading(true);
    setError("");

    const ordersResponse = await getUserOrders();
    console.log("Orders Response:", ordersResponse);
    const ordersData = ordersResponse.data ?? ordersResponse;
    if (!Array.isArray(ordersData)) {
      throw new Error("Unexpected orders response format");
    }

    const formattedOrders: Order[] = ordersData.map((order: any) => ({
      id: order._id,

      date: new Date(order.createdAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: order.isDelivered ? "Delivered" : "Processing",
      payment: order.paymentMethodType === "card" ? "Card" : "Cash",

      itemsCount: order.cartItems.reduce(
        (total: number, item: any) => total + item.count,
        0,
      ),
      total: order.totalOrderPrice,
      city: order.shippingAddress?.city ?? "",
      address: order.shippingAddress?.details ?? "",
      phone: order.shippingAddress?.phone ?? "",
      products: order.cartItems.map((item: any) => ({
        id: item.product?._id,
        title: item.product?.title ?? "Product",
        count: item.count,
        price: item.price,
      })),
    }));

    setOrders(formattedOrders);

    if (formattedOrders.length > 0) {
      setExpandedOrder(formattedOrders[0].id);
    }
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Failed to load orders",
    );
  } finally {
    setLoading(false);
  }
}
useEffect(() => {
  getOrders();
}, []);
  return (
    <main className="min-h-screen bg-slate-50/50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-5xl">

        {/* Breadcrumb */}
        <nav className="mb-7 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="transition hover:text-green-600">
            Home
          </Link>

          <span>/</span>

          <span className="font-medium text-slate-900">
            My Orders
          </span>
        </nav>

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-xl text-white shadow-md shadow-green-600/20">
              <FaBagShopping />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                My Orders
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Track and manage your orders
              </p>
            </div>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-2 text-sm font-medium text-green-600 transition hover:gap-3"
          >
            <FaArrowLeft />
            Continue Shopping
          </Link>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="py-16 text-center text-sm text-slate-500">
            Loading your orders...
          </div>
        ) : error ? (
          /* Error */
          <div className="rounded-xl bg-red-50 p-6 text-center text-sm text-red-600">
            {error}
          </div>
        ) : orders.length === 0 ? (
          /* Empty State */
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-14 text-center">
            <FaBagShopping className="mx-auto mb-4 text-4xl text-slate-300" />

            <h2 className="text-lg font-bold text-slate-800">
              No Orders Yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              You haven't placed any orders yet.
            </p>

            <Link
              href="/shop"
              className="mt-5 inline-flex rounded-lg bg-green-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-green-700"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          /* Orders */
          <div className="space-y-5">
            {orders.map((order) => {
              const isExpanded = expandedOrder === order.id;

              return (
                <article
                  key={order.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-green-900/5"
                >
                  {/* Order Card */}
                  <div className="flex flex-wrap items-center gap-4 p-5">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-3xl text-slate-300">
                      <FaShirt />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                            order.status === "Processing"
                              ? "bg-amber-50 text-amber-700"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {order.status}
                        </span>

                        <span className="text-xs text-slate-400">
                          #{order.id}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <FaCalendarDays />
                          {order.date}
                        </span>

                        <span className="flex items-center gap-1.5">
                          <FaBox />
                          {order.itemsCount} items
                        </span>

                        <span className="flex items-center gap-1.5">
                          <FaLocationDot />
                          {order.city}
                        </span>
                      </div>

                      <p className="mt-3 text-lg font-bold text-slate-900">
                        {order.total?.toLocaleString()}
                        <span className="ml-1 text-xs font-normal text-slate-400">
                          EGP
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        title={order.payment}
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          order.payment === "Card"
                            ? "bg-purple-50 text-purple-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {order.payment === "Card" ? (
                          <FaCreditCard />
                        ) : (
                          <FaMoneyBillWave />
                        )}
                      </span>

                      <button
                        onClick={() =>
                          setExpandedOrder(
                            isExpanded ? null : order.id,
                          )
                        }
                        className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                          isExpanded
                            ? "bg-green-600 text-white shadow-md shadow-green-600/20"
                            : "bg-slate-100 text-slate-600 hover:bg-green-50 hover:text-green-700"
                        }`}
                      >
                        {isExpanded ? "Hide" : "Details"}

                        {isExpanded ? (
                          <FaChevronUp />
                        ) : (
                          <FaChevronDown />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Details */}
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${
                      isExpanded
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-slate-100 p-5">

                        {/* Products */}
                        <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-800">
                          <FaBox className="text-green-600" />
                          Order Items
                        </h3>

                        <div className="space-y-3">
                          {order.products.map((product) => (
                            <div
                              key={product.id}
                              className="flex items-center gap-3 rounded-lg bg-slate-50 p-3 transition hover:bg-green-50/50"
                            >
                              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white text-xl text-slate-300">
                                <FaShirt />
                              </div>

                              <div className="flex-1">
                                <p className="text-sm font-semibold text-slate-800">
                                  {product.title}
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                  {product.count} × {product.price} EGP
                                </p>
                              </div>

                              <p className="text-sm font-bold text-slate-800">
                                {(
                                  product.count * product.price
                                ).toLocaleString()}{" "}
                                EGP
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Address & Summary */}
                        <div className="mt-5 grid gap-4 md:grid-cols-2">

                          {/* Delivery Address */}
                          <div className="rounded-xl border border-slate-100 p-4">
                            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
                              <FaLocationDot className="text-green-600" />
                              Delivery Address
                            </h3>

                            <p className="text-sm font-medium text-slate-800">
                              {order.city}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                              {order.address}
                            </p>

                            <p className="mt-3 flex items-center gap-2 text-xs text-slate-500">
                              <FaPhone className="text-green-600" />
                              {order.phone}
                            </p>
                          </div>

                          {/* Order Summary */}
                          <div className="rounded-xl bg-amber-50 p-4">
                            <h3 className="mb-4 text-sm font-semibold text-slate-800">
                              Order Summary
                            </h3>

                            <div className="space-y-3 text-sm text-slate-600">
                              <div className="flex justify-between">
                                <span>Subtotal</span>

                                <span>
                                  {order.total?.toLocaleString()} EGP
                                </span>
                              </div>

                              <div className="flex justify-between">
                                <span>Shipping</span>

                                <span className="font-medium text-green-600">
                                  Free
                                </span>
                              </div>
                            </div>

                            <div className="mt-4 flex justify-between border-t border-amber-200 pt-3 font-bold text-slate-900">
                              <span>Total</span>

                              <span>
                                {order.total?.toLocaleString()} EGP
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Trust Section */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-6 rounded-xl bg-green-50 px-5 py-4 text-xs font-medium text-slate-600">
          <span className="flex items-center gap-2">
            <FaTruck className="text-green-600" />
            Free Shipping
          </span>

          <span className="flex items-center gap-2">
            <FaCreditCard className="text-green-600" />
            Secure Payment
          </span>

          <span className="flex items-center gap-2">
            <FaBagShopping className="text-green-600" />
            Easy Shopping
          </span>
        </div>

      </div>
    </main>
  );
 }