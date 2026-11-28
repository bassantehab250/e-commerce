import Link from "next/link";
import { FaFire, FaWandMagicSparkles, FaArrowRight } from "react-icons/fa6";

const banners = [
  {
    badge: "Deal of the Day",
    badgeIcon: FaFire,
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    href: "/shop",
    gradient: "bg-linear-to-br from-emerald-500 to-emerald-700",
    buttonText: "text-emerald-600",
  },
  {
    badge: "New Arrivals",
    badgeIcon: FaWandMagicSparkles,
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    href: "/shop",
    gradient: "bg-linear-to-br from-orange-500 to-rose-500",
    buttonText: "text-orange-500",
  },
];

export default function HomePromoBanners() {
  return (
    <section className="grid gap-6 px-4 py-8 sm:px-6 md:grid-cols-2">
      {banners.map(({ badge, badgeIcon: Icon, title, text, discount, code, button, href, gradient, buttonText }) => (
        <div key={title} className={`relative overflow-hidden rounded-2xl p-8 text-white ${gradient}`}>
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm">
              <Icon /> {badge}
            </span>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">{title}</h2>
            <p className="mt-3 text-white/90 md:text-lg">{text}</p>

            <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="text-3xl font-bold md:text-4xl">{discount}</span>
              <span className="text-white/80">
                Use code: <b className="text-white">{code}</b>
              </span>
            </div>

            <Link
              href={href}
              className={`mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 font-semibold transition-transform hover:scale-105 ${buttonText}`}
            >
              {button} <FaArrowRight />
            </Link>
          </div>
        </div>
      ))}
    </section>
  );
}