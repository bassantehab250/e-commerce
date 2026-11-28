import Image from "next/image";
import FeaturedProducts from "./_components/FeaturedProducts/FeaturedProducts";
import img1 from "./../assets/images/home-slider.png";
import HeroSlide, { HeroSlideProps } from "./_components/Slider/HeroSlide";
import Slider from "./_components/Slider/Slider";
import HomeCategories from "./_components/HomeCategories/HomeCategories";
import HomeFeaturesBar from "./_components/HomeFeaturesBar/HomeFeaturesBar";
import HomePromoBanners from "./_components/HomePromoBanners/HomePromoBanners";

const slides: HeroSlideProps[] = [
  {
    image: img1.src,
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
    buttons: [
      { label: "Shop Now", href: "/shop", variant: "solid" },
      { label: "View Deals", href: "/deals", variant: "outline" },
    ],
  },
  {
    image: img1.src,
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to your table",
    buttons: [
      { label: "Shop Now", href: "/shop", variant: "solid" },
      { label: "Learn More", href: "/about", variant: "outline" },
    ],
  },
  {
    image: img1.src,
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
    buttons: [
      { label: "Order Now", href: "/shop", variant: "solid" },
      { label: "Delivery Info", href: "/delivery", variant: "outline" },
    ],
  },
];

export default function Home() {
  return (
    <>
      <Slider className="mb-4 h-100">
  {slides.map((slide) => (
    <HeroSlide key={slide.title} {...slide} />
  ))}
</Slider>
      <HomeFeaturesBar />
      <HomeCategories />
      <HomePromoBanners />
      <FeaturedProducts />
    </>
  );
}
