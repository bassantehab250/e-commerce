"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import {
  FaFacebook,
  FaUserPlus,
  FaStar,
  FaTruckFast,
  FaShieldHalved,
} from "react-icons/fa6";
import {
  RegisterSchema,
  RegisterSchemaType,
} from "../../../schemas/auth.schema";
import { userRegister } from "@/actions/auth.action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const benefits = [
  {
    icon: FaStar,
    title: "Premium Quality",
    text: "Premium quality products sourced from trusted suppliers.",
  },
  {
    icon: FaTruckFast,
    title: "Fast Delivery",
    text: "Same-day delivery available in most areas",
  },
  {
    icon: FaShieldHalved,
    title: "Secure Shopping",
    text: "Your data and payments are completely secure",
  },
];

const label = "mb-2 block text-slate-800";
const errorText = "mt-1.5 text-xs text-red-500";
const base =
  "w-full rounded-lg border px-4 py-3 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2";

const field = (error?: unknown) =>
  `${base} ${
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-slate-200 focus:border-green-500 focus:ring-green-100"
  }`;

export default function Register() {
  const router =useRouter()
  const [serverError, setServerError] = useState(""); // message from the backend

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchemaType>({
    resolver: zodResolver(RegisterSchema),
    mode: "onChange",
  });

  async function mySubmit(data: RegisterSchemaType) {
    console.log(data);
    const isRegisterdSuccefully = await userRegister(data);
    if (isRegisterdSuccefully) {
      toast.success("You Registerd Successfully ❤️", {
        duration: 3000,
        position: "top-center",
      });
      setTimeout(()=>{router.push("/login")},3000)
    
    } else {
      toast.error("We Can't Registerd Now ! 🚫 ", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <section className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      {/* Left: welcome */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">
          Welcome to <span className="text-green-600">FreshCart</span>
        </h1>
        <p className="mt-3 text-lg text-slate-700">
          Join thousands of happy customers who enjoy fresh groceries delivered
          right to their doorstep.
        </p>

        <ul className="mt-8 space-y-6">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-600">
                <Icon />
              </span>
              <div>
                <h3 className="font-semibold text-slate-800">{title}</h3>
                <p className="text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <figure className="mt-8 rounded-xl bg-white p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 font-semibold text-green-700">
              SJ
            </span>
            <div>
              <figcaption className="text-slate-800">Sarah Johnson</figcaption>
              <div className="flex text-yellow-400">
                {Array.from({ length: 5 }, (_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
            </div>
          </div>
          <blockquote className="mt-3 italic text-slate-700">
            "FreshCart has transformed my shopping experience. The quality of
            the products is outstanding, and the delivery is always on time.
            Highly recommend!"
          </blockquote>
        </figure>
      </div>

      {/* Right: form card */}
      <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <h2 className="text-center text-3xl font-bold text-slate-800">
          Create Your Account
        </h2>
        <p className="mt-2 text-center text-slate-600">
          Start your fresh journey with us today
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 font-medium text-slate-800 hover:bg-slate-50"
          >
            <FcGoogle /> Google
          </button>
          <button
            type="button"
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 font-medium text-slate-800 hover:bg-slate-50"
          >
            <FaFacebook className="text-[#1877f2]" /> Facebook
          </button>
        </div>

        <div className="my-5 flex items-center gap-4 text-sm text-slate-600">
          <span className="h-px flex-1 bg-slate-200" /> or{" "}
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(mySubmit)}>
          {/* Name */}
          <div>
            <label htmlFor="name" className={label}>
              Name<span className="text-slate-500">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="Ali"
              className={field(errors.name)}
              {...register("name")}
            />
            {errors.name && <p className={errorText}>{errors.name.message}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className={label}>
              Email<span className="text-slate-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="ali@example.com"
              className={field(errors.email)}
              {...register("email")}
            />
            {errors.email && (
              <p className={errorText}>{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className={label}>
              Password<span className="text-slate-500">*</span>
            </label>
            <input
              id="password"
              type="password"
              placeholder="create a strong password"
              className={field(errors.password)}
              {...register("password")}
            />
            <div className="mt-2 flex items-center gap-3">
              <span className="h-1.5 flex-1 rounded-full bg-slate-200" />
              <span className="text-sm text-slate-700">Weak</span>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Must be at least 8 characters with numbers and symbols
            </p>
            {errors.password && (
              <p className={errorText}>{errors.password.message}</p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="rePassword" className={label}>
              Confirm Password<span className="text-slate-500">*</span>
            </label>
            <input
              id="rePassword"
              type="password"
              placeholder="confirm your password"
              className={field(errors.rePassword)}
              {...register("rePassword")}
            />
            {errors.rePassword && (
              <p className={errorText}>{errors.rePassword.message}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className={label}>
              Phone Number<span className="text-slate-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+1 234 567 8900"
              className={field(errors.phone)}
              {...register("phone")}
            />
            {errors.phone && (
              <p className={errorText}>{errors.phone.message}</p>
            )}
          </div>

          {/* Terms */}
          <label className="flex items-center gap-3 text-slate-800">
            <input type="checkbox" className="h-4 w-4 accent-green-600" />
            <span>
              I agree to the{" "}
              <Link href="#" className="text-green-600 hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="#" className="text-green-600 hover:underline">
                Privacy Policy
              </Link>{" "}
              *
            </span>
          </label>

          {/* Backend error */}
          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-medium text-white hover:bg-green-700"
          >
            <FaUserPlus /> Create My Account
          </button>
        </form>

        <p className="mt-6 border-t border-slate-100 pt-6 text-center text-slate-800">
          Already have an account?{" "}
          <Link href="/login" className="text-green-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </section>
  );
}
