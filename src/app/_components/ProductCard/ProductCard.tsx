import { ProductType } from "@/api/types/product.type";
import Link from "next/link";
import {
  FaRegHeart,
  FaRotate,
  FaRegEye,
  FaStar,
  FaRegStar,
  FaPlus,
} from "react-icons/fa6";
import AddToWishlistButton from "../AddToWishlistButton/AddToWishlistButton";
import AddToCartButton from "../AddToCartButton/AddToCartButton";

const cardActions = [
  { label: "Compare", icon: FaRotate },
  { label: "Quick view", icon: FaRegEye },
];
export default function ProductCard({ product }:{product :ProductType}) {
  return (
    <>
      <div>
        <article className="group relative flex w-full flex-col rounded-lg border border-slate-200 bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
          {/* Image + side actions */}
          <div className="relative flex aspect-square items-center justify-center">
            <img
              src={product.imageCover}
              alt={product.title}
              className="h-full w-full object-contain"
            />

            <div className="absolute top-0 right-0 flex flex-col gap-2">
              <AddToWishlistButton productId={product._id} variant="icon" />
              {cardActions.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-700 shadow-sm transition-colors hover:text-green-600"
                >
                  <Icon />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="mt-4 flex flex-1 flex-col">
            <p className="text-sm text-slate-500">{product.category.name}</p>
            <h3 className="mt-1 line-clamp-1 text-lg text-slate-800">
              {product.title}
            </h3>

            <div className="mt-2 flex items-center gap-2">
              <div className="flex gap-0.5 text-yellow-400">
                {Array.from({ length: 5 }, (_, i) =>
                  i < Math.floor(product.ratingsAverage) ? (
                    <FaStar key={i} />
                  ) : (
                    <FaRegStar key={i} />
                  ),
                )}
              </div>
              <span className="text-sm text-slate-500">
                {product.ratingsAverage} ({product.ratingsQuantity})
              </span>
            </div>

            <div className="mt-auto flex items-center justify-between pt-4">
              {product.priceAfterDiscount ? (
                <>
                  <span className="text-xl font-bold text-green-600">
                    {product.price} EGP
                  </span>
                  <span className="text-sm text-slate-500 line-through">
                    {product.priceAfterDiscount} EGP
                  </span>
                </>
              ) : (
                <>
                  <span className="text-xl font-bold text-green-600">
                    {product.price} EGP
                  </span>
                </>
              )}
              <AddToCartButton productId={product._id} />
            </div>
          </div>
        </article>
    </div>
 </> ); 
 }
