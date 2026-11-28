import Link from "next/link";
import { FaCartShopping, FaHouse, FaAppleWhole, FaCarrot, FaLeaf, FaSeedling } from "react-icons/fa6";
import GoBackButton from "../_components/GoBackButton/GoBackButton"; 

const decorations = [
  { icon: FaAppleWhole, position: "top-24 left-[6%] text-5xl" },
  { icon: FaCarrot, position: "top-48 right-[8%] rotate-45 text-4xl" },
  { icon: FaLeaf, position: "top-[45%] left-[8%] text-4xl" },
  { icon: FaSeedling, position: "top-[50%] right-[18%] text-5xl" },
  { icon: FaAppleWhole, position: "bottom-40 left-[16%] text-3xl" },
  { icon: FaCarrot, position: "bottom-32 right-[7%] rotate-45 text-3xl" },
];

const destinations = [
  { label: "All Products", href: "/shop", highlight: true },
  { label: "Categories", href: "/categories" },
  { label: "Today's Deals", href: "/deals" },
  { label: "Contact Us", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-linear-to-b from-slate-50 to-green-50 px-4 py-16 text-center">
      {/* Floating decorations */}
      {decorations.map(({ icon: Icon, position }, i) => (
        <Icon key={i} className={`pointer-events-none absolute hidden text-green-200 md:block ${position}`} />
      ))}

      {/* Cart card with 404 badge */}
      <div className="relative">
        <div className="flex h-44 w-56 items-center justify-center rounded-3xl bg-white shadow-xl shadow-green-100 sm:h-52 sm:w-64">
          <FaCartShopping className="text-7xl text-green-300 sm:text-8xl" />
        </div>
        <span className="absolute -top-6 -right-8 flex h-24 w-24 items-center justify-center rounded-full bg-green-500 text-3xl font-extrabold text-white ring-8 ring-white shadow-lg">
          404
        </span>
      </div>

      {/* Smile */}
      <div className="mt-10 flex items-center gap-3">
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <span className="h-3 w-7 rounded-b-full border-b-2 border-green-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
      </div>

      <h1 className="mt-8 text-4xl font-extrabold text-slate-900 sm:text-6xl">Oops! Nothing Here</h1>
      <p className="mt-4 max-w-xl text-lg text-slate-600 sm:text-xl">
        Looks like this page went out of stock! Don&apos;t worry, there&apos;s plenty more fresh content to explore.
      </p>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-3 rounded-xl bg-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-green-600/30 transition-transform hover:scale-105"
        >
          <FaHouse /> Go to Homepage
        </Link>
        <GoBackButton />
      </div>

      {/* Popular destinations */}
      <div className="mt-12 rounded-3xl bg-white px-6 py-8 shadow-md sm:px-12">
        <p className="text-sm tracking-widest text-slate-500">POPULAR DESTINATIONS</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {destinations.map(({ label, href, highlight }) => (
            <Link
              key={label}
              href={href}
              className={`rounded-xl px-6 py-3 font-medium transition-colors hover:bg-green-100 hover:text-green-700 ${
                highlight ? "bg-green-50 text-green-700" : "bg-slate-100 text-slate-800"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}