"use client";
import { useState } from "react";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaTruck,
  FaPhone,
  FaRegEnvelope,
  FaRegUser,
  FaArrowRightFromBracket,
  FaMagnifyingGlass,
  FaRegHeart,
  FaCartShopping,
  FaRegAddressCard,
  FaHeadset,
  FaBars,
  FaXmark,
  FaChevronDown,
} from "react-icons/fa6";
import { signOut, useSession } from "next-auth/react";
import { CategoryType } from "@/api/types/product.type";

interface Item {
  label: string;
  href: string;
  icon?: IconType;
  style?: string;
  children?: Item[];
}
const navLinks: Item[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  {
    label: "Categories",
    href: "/categories",
    children: [],
  },
  { label: "Brands", href: "/brands" },
];
const actions: Item[] = [
  {
    label: "Wishlist",
    href: "/wishlist",
    icon: FaRegHeart,
    style: "bg-red-50 text-red-500",
  },
  {
    label: "Cart",
    href: "/cart",
    icon: FaCartShopping,
    style: "bg-green-50 text-green-600",
  },
  { label: "Login", href: "/login", icon: FaRegAddressCard },
];

const authButtons: Item[] = [
  {
    label: "Sign In",
    href: "/login",
    style: "bg-green-600 text-white hover:bg-green-700",
  },
  {
    label: "Sign Up",
    href: "/register",
    style: "border border-green-600 text-green-600 hover:bg-green-50",
  },
];

const contacts: Item[] = [
  { label: "+1 (800) 123-4567", href: "tel:+18001234567", icon: FaPhone },
  {
    label: "support@freshcart.com",
    href: "mailto:support@freshcart.com",
    icon: FaRegEnvelope,
  },
];

const Logo = () => (
  <Link
    href="/"
    className="flex items-center gap-2 text-2xl font-bold text-slate-800"
  >
    <FaCartShopping className="text-green-600" /> FreshCart
  </Link>
);

const Search = ({ className = "", placeholder = "Search products..." }) => (
  <div
    className={`items-center rounded-full border border-slate-200 bg-slate-50 p-1.5 pl-5 ${className}`}
  >
    <input
      placeholder={placeholder}
      className="w-full bg-transparent text-sm focus:outline-none"
    />
    <button
      aria-label="Search"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-600 text-white"
    >
      <FaMagnifyingGlass className="text-sm" />
    </button>
  </div>
);

export default function FreshCartNavbar({ categories }: { categories: CategoryType[] }) {
  const { status } = useSession();
  function handleLogOut(){
    signOut({
      redirect:true,callbackUrl:"/login"
    })
  }
  const [open, setOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
const categoryLinks: Item[] = [
  { label: "All Categories", href: "/categories" },
  ...categories.map((c) => ({ label: c.name, href: `/categories/${c._id}` })),
];

const links: Item[] = navLinks.map((item) =>
  item.children ? { ...item, children: categoryLinks } : item
);
  return (
    <>
      {/* Top bar (scrolls away) */}
      <div className="hidden border-b border-slate-100 text-sm text-slate-500 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <span className="flex items-center gap-2">
            <FaTruck className="text-green-600" /> Free Shipping on Orders 500
            EGP
          </span>
          <div className="flex items-center gap-6">
            {contacts.map(({ label, href, icon: Icon }) => (
              <a
                key={href}
                href={href}
                className="hidden items-center gap-2 hover:text-green-600 lg:flex"
              >
                {Icon && <Icon className="text-xs" />} {label}
              </a>
            ))}
            {status === "unauthenticated" ? (
              <>
                <Link
                  href="/login"
                  className="flex items-center gap-2 hover:text-green-600"
                >
                  <FaArrowRightFromBracket className="text-xs" />
                  Sign In
                </Link>

                <Link
                  href="/signup"
                  className="flex items-center gap-2 hover:text-green-600"
                >
                  <FaArrowRightFromBracket className="text-xs" />
                  Sign Up
                </Link>
              </>
            ) : (
              <><Link
                  href="/login"
                  onClick={handleLogOut}
                  className="flex items-center gap-2 hover:text-green-600"
                >
                  <FaArrowRightFromBracket className="text-xs" />
                  Sign Out
                </Link></>
            )}
          </div>
        </div>
      </div>

      {/* Main bar (fixed) */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-3">
          <Logo />
          <Search
            className="hidden max-w-xl flex-1 md:flex"
            placeholder="Search for products, brands and more..."
          />

          <nav className="hidden items-center gap-6 lg:flex">
            {links.map((item) => (
              <div key={item.href} className="relative">
                {item.children ? (
                  <>
                    <button
                      onClick={() => setCategoriesOpen(!categoriesOpen)}
                      aria-expanded={categoriesOpen}
                      className={`flex items-center gap-2 transition-colors ${
                        categoriesOpen
                          ? "text-green-600"
                          : "text-slate-700 hover:text-green-600"
                      }`}
                    >{item.label}<FaChevronDown
                    className={`text-xs transition-transform duration-200 ${
                          categoriesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {categoriesOpen && (
                      <div className="absolute left-0 top-full z-50 mt-5 w-64 rounded-xl border border-slate-100 bg-white py-3 shadow-xl">
                        {item.children?.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setCategoriesOpen(false)}
                            className="block px-6 py-3 text-base text-slate-600 transition-colors hover:bg-green-50 hover:text-green-600"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className="text-slate-700 transition-colors hover:text-green-600"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            {actions.map(({ label, href, icon: Icon, style }) => (
              <Link
                key={href}
                href={href}
                aria-label={label}
                className={`${style ? "flex" : "hidden lg:flex"} h-10 w-10 items-center justify-center rounded-full text-lg text-slate-600 hover:bg-green-50 hover:text-green-600`}
              >
                {Icon && <Icon />}
              </Link>
            ))}
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-lg lg:hidden"
            >
              <FaBars />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer (opens from the right) */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${open ? "" : "pointer-events-none"}`}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
        />
        <aside
          className={`absolute top-0 right-0 flex h-full w-80 max-w-[85%] flex-col gap-4 overflow-y-auto bg-white p-5 shadow-xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100"
            >
              <FaXmark />
            </button>
          </div>

          <Search className="flex" />

          <nav className="flex flex-col">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3 text-slate-700 hover:text-green-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            {actions
              .filter((a) => a.style)
              .map(({ label, href, icon: Icon, style }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 hover:text-green-600"
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${style}`}
                  >
                    {Icon && <Icon />}
                  </span>
                  {label}
                </Link>
              ))}
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
            {authButtons.map(({ label, href, style }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={`rounded-xl py-3 text-center text-sm font-semibold ${style}`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3 text-sm">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-600">
              <FaHeadset />
            </span>
            <div>
              <p className="font-semibold">Need Help?</p>
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="text-green-600"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}