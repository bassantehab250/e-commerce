"use client";

import { Children, ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import type { SwiperOptions } from "swiper/types";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./../../globals.css";

export default function Slider({
  children,
  className = "",
  spaceBetween = 0,
  slidesPerView = 1,
  breakpoints,
  showNavigation = true,
  showPagination = true,
  onSwiper,
  thumbs,
}: {
  children: ReactNode;
  className?: string;
  spaceBetween?: number;
  slidesPerView?: number;
  breakpoints?: SwiperOptions["breakpoints"];
  showNavigation?: boolean;
  showPagination?: boolean;
  onSwiper?: (swiper: SwiperType) => void;
  thumbs?: SwiperType | null;
}) {
  return (
    <Swiper
      className={`w-full ${className}`}
      modules={[Navigation, Pagination, Thumbs]}
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      breakpoints={breakpoints}
      navigation={showNavigation}
      watchSlidesProgress
      onSwiper={onSwiper}
      thumbs={thumbs && !thumbs.destroyed ? { swiper: thumbs } : undefined}
      pagination={
        showPagination && {
          clickable: true,
          renderBullet: (_, cls) =>
            `<span class="${cls} h-3! w-3! rounded-full! bg-white/60! opacity-100!"></span>`,
          bulletActiveClass: "w-8! bg-white!",
        }
      }
    >
      {Children.map(children, (child) => (
        <SwiperSlide>{child}</SwiperSlide>
      ))}
    </Swiper>
  );
}