"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createCashOrder, onlinePayment } from "@/actions/checkout.action";
import { getLoggedUserCart } from "@/actions/cart.action";
import { checkoutSchema, checkoutSchemaType } from "@/schemas/checkout.schema";
import {
  FaReceipt,
  FaArrowLeft,
  FaHouse,
  FaBookmark,
  FaLocationDot,
  FaPlus,
  FaCircleInfo,
  FaBuilding,
  FaPhone,
  FaWallet,
  FaMoneyBill1,
  FaCreditCard,
  FaShieldHalved,
  FaBagShopping,
  FaTruck,
  FaArrowRotateLeft,
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
} from "react-icons/fa6";

interface CartProduct {
  _id: string;
  count: number;
  price: number;
  product: { id: string; title: string; imageCover: string };
}
interface CartData {
  _id: string;
  totalCartPrice: number;
  products: CartProduct[];
}
const savedAddresses = [
  { id: "1", name: "Sadat City", details: "Sadat City", phone: "01097514862", city: "Sadat City" },
];

const paymentOptions = [
  {
    value: "cash",
    title: "Cash on Delivery",
    text: "Pay when your order arrives at your doorstep",
    icon: FaMoneyBill1,
    brands: false,
  },
  {
    value: "card",
    title: "Pay Online",
    text: "Secure payment with Credit/Debit Card via Stripe",
    icon: FaCreditCard,
    brands: true,
  },
];

const trust = [
  { icon: FaShieldHalved, text: "Secure", color: "text-green-600" },
  { icon: FaTruck, text: "Fast Delivery", color: "text-blue-500" },
  { icon: FaArrowRotateLeft, text: "Easy Returns", color: "text-orange-500" },
];

const card = "overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm";
const cardHeader = "bg-linear-to-r from-green-600 to-green-700 px-6 py-5 text-white";
const label = "mb-2 block text-sm font-medium text-slate-800";
const errorText = "mt-1.5 text-xs text-red-500";
const input =
  "w-full rounded-xl border border-slate-200 bg-white py-3.5 pr-4 pl-14 text-sm placeholder:text-slate-400 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-100";
const inputIcon =
  "absolute left-3 flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sm text-slate-500";

export default function Checkout() {
  const { id } = useParams<{ id: string }>(); // cart id from the URL
  const router = useRouter();

  const [cart, setCart] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<checkoutSchemaType>({
    defaultValues: { city: "", details: "", phone: "", paymentMethod: "cash" },
    resolver: zodResolver(checkoutSchema),
    mode: "onChange",
  });

  useEffect(() => {
    async function getCart() {
      const res = await getLoggedUserCart();
      if (res.status === "success") setCart(res.data);
      setLoading(false);
    }
    getCart();
  }, []);

  async function mySubmit({ paymentMethod, ...shippingAddress }: checkoutSchemaType) {
    if (paymentMethod === "card") {
      const res = await onlinePayment(id, window.location.origin, shippingAddress);
      if (res.status === "success") {
        window.location.href = res.session.url; // Stripe page
      } else {
        toast.error(res.message ?? "Something went wrong", { position: "top-center" });
      }
    } else {
      const res = await createCashOrder(id, shippingAddress);
      if (res.status === "success") {
        toast.success("Order placed successfully", { position: "top-center" });
        router.push("/allorders");
      } else {
        toast.error(res.message ?? "Something went wrong", { position: "top-center" });
      }
    }
  }

  // all hooks are above: early returns come after them
  if (loading) return <p className="py-20 text-center text-slate-500">Loading your order...</p>;
  if (!cart || cart.products.length === 0) {
    return (
      <p className="py-20 text-center text-slate-500">
        Your cart is empty. <Link href="/shop" className="text-green-600 hover:underline">Start shopping</Link>
      </p>
    );
  }

  const orderItems = cart.products;
  const itemsCount = orderItems.reduce((sum, i) => sum + i.count, 0);
  const subtotal = cart.totalCartPrice;

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-slate-500">
        <Link href="/" className="hover:text-green-600">Home</Link> /
        <Link href="/cart" className="hover:text-green-600">Cart</Link> /
        <span className="text-slate-900">Checkout</span>
      </nav>

      {/* Title */}
      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-600 text-xl text-white">
              <FaReceipt />
            </span>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Complete Your Order</h1>
          </div>
          <p className="mt-2 text-slate-600">Review your items and complete your purchase</p>
        </div>
        <Link href="/cart" className="mt-3 flex items-center gap-2 text-green-600 hover:underline">
          <FaArrowLeft className="text-sm" /> Back to Cart
        </Link>
      </div>

      <form onSubmit={handleSubmit(mySubmit)} className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_420px]">
        {/* ================= Left column ================= */}
        <div className="space-y-6">
          {/* Shipping address */}
          <section className={card}>
            <div className={cardHeader}>
              <h2 className="flex items-center gap-3 text-lg font-bold">
                <FaHouse /> Shipping Address
              </h2>
              <p className="mt-1 text-sm text-white/90">Where should we deliver your order?</p>
            </div>

            <div className="space-y-5 p-6">
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-slate-900">
                  <FaBookmark className="text-sm text-green-600" /> Saved Addresses
                </h3>
                <p className="mt-2 text-sm text-slate-600">Select a saved address or enter a new one below</p>
              </div>

              {savedAddresses.map(({ id: addressId, name, details, phone, city }) => (
                <div
                  key={addressId}
                  className="flex items-start gap-4 rounded-xl border-2 border-slate-200 p-4 hover:border-green-500"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
                    <FaLocationDot />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{name}</p>
                    <p className="text-sm text-slate-600">{details}</p>
                    <p className="mt-1 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5"><FaPhone /> {phone}</span>
                      <span className="flex items-center gap-1.5"><FaBuilding /> {city}</span>
                    </p>
                  </div>
                </div>
              ))}

              <button
                type="button"
                className="flex w-full items-center gap-4 rounded-xl border-2 border-dashed border-green-500 bg-green-50 p-4 text-left"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-600 text-white">
                  <FaPlus />
                </span>
                <span>
                  <span className="block font-semibold text-green-700">Use a different address</span>
                  <span className="block text-sm text-slate-600">Enter a new shipping address manually</span>
                </span>
              </button>

              <div className="flex items-center gap-4 rounded-xl bg-green-50 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-blue-600">
                  <FaCircleInfo />
                </span>
                <div className="text-sm">
                  <p className="font-medium text-blue-600">Delivery Information</p>
                  <p className="text-xs text-blue-500">Please ensure your address is accurate for smooth delivery</p>
                </div>
              </div>

              {/* City */}
              <div>
                <label htmlFor="city" className={label}>
                  City <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className={inputIcon}><FaBuilding /></span>
                  <input id="city" type="text" placeholder="e.g. Cairo, Alexandria, Giza" className={input} {...register("city")} />
                </div>
                {errors.city && <p className={errorText}>{errors.city.message}</p>}
              </div>

              {/* Street address */}
              <div>
                <label htmlFor="details" className={label}>
                  Street Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className={`${inputIcon} top-4`}><FaLocationDot /></span>
                  <textarea
                    id="details"
                    rows={3}
                    placeholder="Street name, building number, floor, apartment..."
                    className={`${input} resize-none`}
                    {...register("details")}
                  />
                </div>
                {errors.details && <p className={errorText}>{errors.details.message}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className={label}>
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative flex items-center">
                  <span className={inputIcon}><FaPhone /></span>
                  <input id="phone" type="tel" placeholder="01xxxxxxxxx" className={`${input} pr-36`} {...register("phone")} />
                  <span className="absolute right-4 text-xs text-slate-400">Egyptian numbers only</span>
                </div>
                {errors.phone && <p className={errorText}>{errors.phone.message}</p>}
              </div>
            </div>
          </section>

          {/* Payment method */}
          <section className={card}>
            <div className={cardHeader}>
              <h2 className="flex items-center gap-3 text-lg font-bold">
                <FaWallet /> Payment Method
              </h2>
              <p className="mt-1 text-sm text-white/90">Choose how you&apos;d like to pay</p>
            </div>

            <div className="space-y-4 p-6">
              {paymentOptions.map(({ value, title, text, icon: Icon, brands }) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-4 rounded-xl border-2 border-slate-200 p-4 transition-colors has-checked:border-green-500 has-checked:bg-green-50 has-checked:[&_.icon]:bg-green-600 has-checked:[&_.icon]:text-white has-checked:[&_.title]:text-green-700"
                >
                  <span className="icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-500">
                    <Icon />
                  </span>
                  <span className="flex-1">
                    <span className="title block font-semibold text-slate-900">{title}</span>
                    <span className="block text-sm text-slate-600">{text}</span>
                    {brands && (
                      <span className="mt-2 flex gap-2 text-2xl">
                        <FaCcVisa className="text-blue-700" />
                        <FaCcMastercard className="text-orange-500" />
                        <FaCcAmex className="text-blue-500" />
                      </span>
                    )}
                  </span>
                  <input
                    type="radio"
                    value={value}
                    {...register("paymentMethod")}
                    className="h-6 w-6 shrink-0 appearance-none rounded-full border-2 border-slate-300 checked:border-green-600 checked:bg-green-600 checked:ring-[5px] checked:ring-white checked:ring-inset"
                  />
                </label>
              ))}

              <div className="flex items-center gap-4 rounded-xl bg-green-50 p-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                  <FaShieldHalved />
                </span>
                <div className="text-sm">
                  <p className="font-medium text-green-700">Secure &amp; Encrypted</p>
                  <p className="text-xs text-green-600">Your payment info is protected with 256-bit SSL encryption</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* ================= Order summary ================= */}
        <aside className={`${card} lg:sticky lg:top-24`}>
          <div className={cardHeader}>
            <h2 className="flex items-center gap-3 text-lg font-bold">
              <FaBagShopping /> Order Summary
            </h2>
            <p className="mt-1 text-sm text-white/90">{itemsCount} items</p>
          </div>

          <div className="p-6">
            <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
              {orderItems.map(({ _id, count, price, product }) => (
                <li key={_id} className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-100 bg-white p-1">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={product.imageCover} alt={product.title} className="h-full w-full object-contain" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{product.title}</p>
                    <p className="text-xs text-slate-500">{count} × {price} EGP</p>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{(count * price).toLocaleString()}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-5 space-y-3 border-t border-slate-100 pt-5 text-slate-700">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd>{subtotal.toLocaleString()} EGP</dd>
              </div>
              <div className="flex justify-between">
                <dt className="flex items-center gap-2"><FaTruck className="text-slate-400" /> Shipping</dt>
                <dd className="font-semibold text-green-600">FREE</dd>
              </div>
            </dl>

            <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-4">
              <span className="font-semibold text-slate-900">Total</span>
              <span className="text-3xl font-bold text-green-600">
                {subtotal.toLocaleString()}
                <span className="ml-1 text-xs font-normal text-slate-400">EGP</span>
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-semibold text-white shadow-lg shadow-green-600/30 hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FaReceipt /> {isSubmitting ? "Placing order..." : "Place Order"}
            </button>

            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-500">
              {trust.map(({ icon: Icon, text, color }) => (
                <li key={text} className="flex items-center gap-1.5">
                  <Icon className={color} /> {text}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </form>
    </main>
  );
}