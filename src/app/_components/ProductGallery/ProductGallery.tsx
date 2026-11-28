"use client";

import { useState } from "react";
import type { Swiper as SwiperType } from "swiper";
import Slider from "@/app/_components/Slider/Slider";

export default function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [thumbs, setThumbs] = useState<SwiperType | null>(null);

  return (
    <div className="h-fit min-w-0 rounded-xl border border-slate-100 p-3 shadow-sm">
      {/* Main image: changes when a thumbnail is clicked */}
      <Slider className="aspect-3/4 rounded-lg bg-slate-50" thumbs={thumbs} showPagination={false}>
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`${src}-${i}`} src={src} alt={title} className="h-full w-full object-contain" />
        ))}
      </Slider>

      {/* Thumbnails */}
      <Slider
        className="mt-3 [&_.swiper-slide]:cursor-pointer [&_.swiper-slide-thumb-active_img]:border-slate-500"
        onSwiper={setThumbs}
        slidesPerView={4}
        spaceBetween={8}
        showNavigation={false}
        showPagination={false}
      >
        {images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`${src}-${i}`} src={src} alt="" className="h-20 w-full rounded-md border-2 border-transparent bg-slate-50 object-cover" />
        ))}
      </Slider>
    </div>
  );
}