"use client";
import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FcGoogle } from "react-icons/fc";
import {
  FaFacebook,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaTruck,
  FaShieldHalved,
  FaClock,
  FaUsers,
  FaStar,
} from "react-icons/fa6";
import { LoginSchema, LoginSchemaType } from "../../../schemas/auth.schema"; // you write the schema
import { redirect, useRouter } from "next/navigation";
import { userLogin, userRegister } from "@/actions/auth.action";
import { toast } from "sonner";
import img1 from "../../../assets/images/login.png"
import {signIn} from "next-auth/react"
const features = [
  { icon: FaTruck, text: "Free Delivery" },
  { icon: FaShieldHalved, text: "Secure Payment" },
  { icon: FaClock, text: "24/7 Support" },
];

const trust = [
  { icon: FaLock, text: "SSL Secured" },
  { icon: FaUsers, text: "50K+ Users" },
  { icon: FaStar, text: "4.9 Rating" },
];

const label = "mb-2 block text-sm font-medium text-slate-800";
const errorText = "mt-1.5 text-xs text-red-500";
const socialBtn =
  "flex w-full items-center justify-center gap-3 rounded-lg border border-slate-200 py-3 font-medium text-slate-800 hover:bg-slate-50";
const base =
  "w-full rounded-lg border py-3 pl-11 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2";

const field = (error?: unknown, pr = "pr-4") =>
  `${base} ${pr} ${
    error
      ? "border-red-400 focus:border-red-500 focus:ring-red-100"
      : "border-slate-200 focus:border-green-500 focus:ring-green-100"
  }`;

export default function Login() {
    const router =useRouter()
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState(""); // message from the backend

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchemaType>({
    resolver: zodResolver(LoginSchema),
    mode: "onChange",
  });

  async function mySubmit(data: LoginSchemaType) {
    console.log(data); 
    //  const result = await userLogin(data);

    //  const res =await fetch(`http://localhost:3000/api/products`)
    //  const myData = await res.json()
    //  console.log(myData)
    const response = await signIn("credentials",{...data,redirect:false,callbackUrl:"/"})
    console.log(response)
    if (response?.ok) {
      toast.success("You Login Successfully ❤️", {
        duration: 3000,
        position: "top-center",
      });
      setTimeout(()=>{router.push("/")},3000)
    
    } else {
      toast.error(response?.error||"We Can't Login Now ! 🚫 ", {
        duration: 3000,
        position: "top-center",
      });
    }
  }

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      {/* Left: illustration */}
      <div className="text-center">
        <div className="overflow-hidden rounded-2xl bg-white shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={img1.src} alt="Shopping cart full of fresh vegetables" className="mx-auto h-72 object-cover w-full sm:h-96" />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900">FreshCart - Your One-Stop Shop for Fresh Products</h1>
        <p className="mt-3 text-lg text-slate-700">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>

        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-700">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="text-green-600" /> {text}
            </li>
          ))}
        </ul>
      </div>

      {/* Right: form card */}
      <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <div className="text-center">
          <p className="text-3xl font-bold text-slate-800">
            <span className="text-green-600">Fresh</span>Cart
          </p>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">Welcome Back!</h2>
          <p className="mt-2 text-slate-600">Sign in to continue your fresh shopping experience</p>
        </div>

        <div className="mt-6 space-y-3">
          <button type="button" className={socialBtn}><FcGoogle className="text-xl" /> Continue with Google</button>
          <button type="button" className={socialBtn}><FaFacebook className="text-xl text-[#1877f2]" /> Continue with Facebook</button>
        </div>

        <div className="my-5 flex items-center gap-4 text-xs text-slate-600">
          <span className="h-px flex-1 bg-slate-200" /> OR CONTINUE WITH EMAIL <span className="h-px flex-1 bg-slate-200" />
        </div>

        <form className="space-y-5" onSubmit={handleSubmit(mySubmit)}>
          {/* Email */}
          <div>
            <label htmlFor="email" className={label}>Email Address</label>
            <div className="relative">
              <FaEnvelope className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
              <input id="email" type="email" placeholder="Enter your email" className={field(errors.email)} {...register("email")} />
            </div>
            {errors.email && <p className={errorText}>{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-slate-800">Password</label>
              <Link href="/forgot-password" className="text-sm text-green-600 hover:underline">Forgot Password?</Link>
            </div>
            <div className="relative">
              <FaLock className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                className={field(errors.password, "pr-12")}
                {...register("password")}
              />
              <button
                type="button"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-4 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && <p className={errorText}>{errors.password.message}</p>}
          </div>

          {/* Keep me signed in */}
          <label className="flex items-center gap-3 text-sm text-slate-800">
            <input type="checkbox" className="h-4 w-4 accent-green-600" /> Keep me signed in
          </label>

          {/* Backend error */}
          {serverError && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {serverError}
            </div>
          )}

          <button type="submit" className="w-full rounded-lg bg-green-600 py-3.5 font-medium text-white shadow-md shadow-green-600/20 hover:bg-green-700">
            Sign In
          </button>
        </form>

        <p className="mt-6 border-t border-slate-100 pt-6 text-center text-slate-800">
          New to FreshCart? <Link href="/register" className="font-medium text-green-600 hover:underline">Create an account</Link>
        </p>

        <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-600">
          {trust.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5"><Icon /> {text}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}