import Link from "next/link";
import {
  FaHouse,
  FaChevronRight,
  FaChevronLeft,
  FaStar,
  FaRegStar,
  FaMinus,
  FaPlus,
  FaCartShopping,
  FaBolt,
  FaRegHeart,
  FaShareNodes,
  FaTruck,
  FaArrowRotateLeft,
  FaShieldHalved,
} from "react-icons/fa6";
import { getSingleProduct } from "@/api/services/routemisr.service";
import AddToCartButton from "@/app/_components/AddToCartButton/AddToCartButton";
import { notFound } from "next/navigation";
import AddToWishlistButton from "@/app/_components/AddToWishlistButton/AddToWishlistButton";

const breadcrumb = [
  { label: "Home", href: "/" },
  { label: "Women's Fashion", href: "#" },
  { label: "Women's Clothing", href: "#" },
  { label: "Woman Shawl", href: "#" },
];

const perks = [
  { icon: FaTruck, title: "Free Delivery", text: "Orders over 550" },
  { icon: FaArrowRotateLeft, title: "30 Days Return", text: "Money back" },
  { icon: FaShieldHalved, title: "Secure Payment", text: "100% Protected" },
];

const card = "rounded-xl border border-slate-100 shadow-sm";
const outlineBtn = "flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-3 hover:border-green-600 hover:text-green-600";

// props dynamic data =====> (id)
export default async function Productdetails(props :{params :Promise<{id:string}>}) {
const params = await props.params 
// id of product
const id = params.id
// call api in service file
  const myProduct = await getSingleProduct(id)
  if (!myProduct) notFound();
//   async function getRelatedProducts(): Promise<ProductType[]> {
//   try {
//     const res = await fetch(
//       "https://ecommerce.routemisr.com/api/v1/products?limit=20",
//       { cache: "no-store" }
//     );

//     if (!res.ok) return [];

//     const data = await res.json();

//     const products: ProductType[] = data.data || [];

//     return products.filter(
//       (product) => product.id !== myProduct?.id
//     );

//   } catch (error) {
//     console.log(error);
//     return [];
//   }
// }

// const relatedProducts = await getRelatedProducts();

  return (
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {breadcrumb.map(({ label, href }, i) => (
          <span key={label} className="flex items-center gap-2">
            {i > 0 && <FaChevronRight className="text-[10px]" />}
            <Link href={href} className="flex items-center gap-1.5 hover:text-green-600">
              {i === 0 && <FaHouse />} {label}
            </Link>
          </span>
        ))}
      </nav>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1fr_2.3fr]">
        {/* Gallery */}
        <div className={`${card} h-fit p-3`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={myProduct?.imageCover} alt={myProduct?.title} className="aspect-3/4 w-full rounded-lg bg-slate-50 object-contain" />
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {myProduct?.images.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" className="h-20 w-20 shrink-0 rounded-md border-2 border-transparent bg-slate-50 object-cover" />
            ))}
          </div>
        </div>

        {/* Info */}
        <div className={`${card} p-5 sm:p-6`}>
          <div className="flex gap-2 text-xs">
            <span className="rounded-full bg-green-50 px-3 py-1 text-green-700">Women's Fashion</span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600">DefActo</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">Woman Shawl</h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-slate-600">
            <span className="flex text-yellow-400"><FaStar /><FaStar /><FaStar /><FaStar /><FaRegStar /></span>
            {myProduct?.ratingsAverage} ({myProduct?.ratingsQuantity} reviews)
          </div>

          <p className="mt-4 text-3xl font-bold text-slate-900">{myProduct?.price} EGP</p>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-xs text-green-700">
            <span className="h-2 w-2 rounded-full bg-green-500" /> In Stock
          </span>

          <p className="mt-6 border-t border-slate-100 pt-6 text-slate-700">
            {myProduct?.description}
          </p>

          <p className="mt-6 text-sm text-slate-700">Quantity</p>
          <div className="mt-2 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-slate-200">
              <button aria-label="Decrease" className="p-4 text-slate-500 hover:text-green-600"><FaMinus /></button>
              <span className="w-10 text-center">1</span>
              <button aria-label="Increase" className="p-4 text-slate-500 hover:text-green-600"><FaPlus /></button>
            </div>
            <span className="text-sm text-slate-500">{myProduct?.quantity} available</span>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-lg bg-slate-50 px-4 py-4">
            <span className="text-slate-700">Total Price:</span>
            <span className="text-xl font-bold text-green-600">149.00 EGP</span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <AddToCartButton productId={myProduct._id} variant="full" />
            <button className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 py-3.5 font-medium text-white hover:bg-slate-800">
              <FaBolt /> Buy Now
            </button>
          </div>
          <div className="mt-4 flex gap-3">
            <AddToWishlistButton productId={myProduct._id}/>
            <button aria-label="Share" className={`${outlineBtn} w-12`}><FaShareNodes /></button>
          </div>

          <div className="mt-6 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
            {perks.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600">
                  <Icon />
                </span>
                <div className="text-sm leading-tight">
                  <p className="font-medium text-slate-800">{title}</p>
                  <p className="text-xs text-slate-500">{text}</p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* You may also like */}
      <section className="mt-12">
{/* <RelatedProducts products={relatedProducts} /> */}
      </section>
    </main>
  );

  
}
