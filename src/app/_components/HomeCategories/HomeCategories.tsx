import Link from 'next/link'
import { FaArrowRight } from 'react-icons/fa6'
import { getAllCategories } from '@/api/services/Categories';

export default async function HomeCategories(){
    // call api in service file 
    // [object]==>all categories
   const allCategories=await getAllCategories();  
   
  return (
     <>
       <section className="py-6 ">
      <div className="flex items-center justify-between">
        <h1 className="relative ml-8 flex items-center pl-4 text-3xl font-bold text-slate-900 before:absolute before:left-0 before:h-8 before:w-1.5 before:rounded-full before:bg-gradient-to-b before:from-emerald-400 before:to-emerald-800">
        Shop By <span className="ml-1.5 text-emerald-600">Category</span>
      </h1>
        <Link href="/categories" className="flex items-center gap-2 font-medium text-green-600 hover:text-green-700">
          View All Categories <FaArrowRight className="text-sm" />
        </Link>
      </div>

      <div className="mt-10 p-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {allCategories?.map((category)=>
        <Link
            key={category._id}
            href={`/categories/${category._id}`}
            className="flex flex-col items-center gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={category.image} alt={category.name} className="h-20 w-20 rounded-full object-cover" />
            <span className="text-center text-lg text-slate-800">{category.name}</span>
          </Link>
        )}
          

      </div>
    </section>
    </>  )
}
