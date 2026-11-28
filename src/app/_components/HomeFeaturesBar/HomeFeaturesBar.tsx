import React from 'react'
import { FaTruck, FaShieldHalved, FaArrowRotateLeft, FaHeadset } from "react-icons/fa6";

const features = [
  { icon: FaTruck, title: "Free Shipping", text: "On orders over 500 EGP", tint: "bg-blue-50 text-blue-500" },
  { icon: FaShieldHalved, title: "Secure Payment", text: "100% secure transactions", tint: "bg-emerald-50 text-emerald-500" },
  { icon: FaArrowRotateLeft, title: "Easy Returns", text: "14-day return policy", tint: "bg-orange-50 text-orange-500" },
  { icon: FaHeadset, title: "24/7 Support", text: "Dedicated support team", tint: "bg-purple-50 text-purple-500" },
];
export default function HomeFeaturesBar() {
  return (
    <>
       <section className="bg-slate-50 py-4">
      <div className="mx-auto grid grid-cols-1 gap-4 p-2 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text, tint }) => (
          <div key={title} className="flex items-center gap-4 rounded-xl bg-white p-3 shadow-sm">
            <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xl ${tint}`}>
              <Icon />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
              <p className="text-slate-500">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
    </>
  )
}
