import React from "react";
import {
  FaTruck,
  FaArrowRotateLeft,
  FaShieldHalved,
  FaHeadset,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaRegCreditCard,
  FaCartShopping,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
export default function Footer() {
  type Feature = { icon: IconType; title: string; text: string };
  type LinkGroup = { title: string; links: string[] };

  const features: Feature[] = [
    { icon: FaTruck, title: "Free Shipping", text: "On orders over 500 EGP" },
    {
      icon: FaArrowRotateLeft,
      title: "Easy Returns",
      text: "14-day return policy",
    },
    {
      icon: FaShieldHalved,
      title: "Secure Payment",
      text: "100% secure checkout",
    },
    { icon: FaHeadset, title: "24/7 Support", text: "Contact us anytime" },
  ];

  const groups: LinkGroup[] = [
    {
      title: "Shop",
      links: [
        "All Products",
        "Categories",
        "Brands",
        "Electronics",
        "Men's Fashion",
        "Women's Fashion",
      ],
    },
    {
      title: "Account",
      links: [
        "My Account",
        "Order History",
        "Wishlist",
        "Shopping Cart",
        "Sign In",
        "Create Account",
      ],
    },
    {
      title: "Support",
      links: [
        "Contact Us",
        "Help Center",
        "Shipping Info",
        "Returns & Refunds",
        "Track Order",
      ],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
  ];

  const contacts = [
    { icon: FaPhone, text: "+1 (800) 123-4567" },
    { icon: FaEnvelope, text: "support@freshcart.com" },
    { icon: FaLocationDot, text: "123 Commerce Street, New York, NY 10001" },
  ];

  const socials = [
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaInstagram, label: "Instagram" },
    { icon: FaYoutube, label: "YouTube" },
  ];

  const payments = ["Visa", "Mastercard", "PayPal"];
  return (
    <footer>
      {/* Features strip */}
      <div className="bg-green-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600">
                <Icon className="text-base" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">
                  {title}
                </h4>
                <p className="text-xs text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="bg-slate-900 text-slate-400">
        <div className="mx-auto max-w-7xl px-6 pt-10 pb-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
            {/* Brand column */}
            <div>
              <a
                href="/"
                className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-2.5"
              >
                <FaCartShopping className="text-xl text-green-600" />
                <span className="text-2xl font-bold tracking-tight text-slate-900">
                  FreshCart
                </span>
              </a>

              <p className="mt-6 max-w-md text-sm leading-6 text-slate-400">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              <ul className="mt-6 space-y-3 text-sm">
                {contacts.map(({ icon: Icon, text }) => (
                  <li
                    key={text}
                    className="flex items-center gap-3 text-slate-300"
                  >
                    <Icon className="text-green-500" />
                    <span>{text}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex gap-3">
                {socials.map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-green-600 hover:text-white"
                  >
                    <Icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {groups.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-base font-semibold text-white">{title}</h3>
                <ul className="mt-6 space-y-3.5 text-sm">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="transition-colors hover:text-green-500"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm sm:flex-row">
            <p className="text-slate-500">
              © 2026 FreshCart. All rights reserved.
            </p>
            <ul className="flex items-center gap-5 text-slate-500">
              {payments.map((name) => (
                <li key={name} className="flex items-center gap-2">
                  <FaRegCreditCard />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
