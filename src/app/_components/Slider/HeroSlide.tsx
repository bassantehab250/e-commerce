import Link from "next/link";

export interface SlideButton {
  label: string;
  href: string;
  variant: "solid" | "outline";
}

export interface HeroSlideProps {
  image: string;
  title: string;
  subtitle: string;
  buttons: SlideButton[];
}

const buttonStyles = {
  solid: "bg-white text-green-600 hover:bg-green-50",
  outline: "border-2 border-white/50 text-white hover:bg-white/10",
};

export default function HeroSlide({ image, title, subtitle, buttons }: HeroSlideProps) {
  return (
    <div className="relative h-full w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={title} className="h-full w-full object-cover" />

      {/* Green layer */}
      <div className="absolute inset-0 bg-linear-to-r from-green-600/85 to-green-400/60" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-14 text-white md:px-20">
        <h2 className="max-w-xl text-3xl font-bold md:text-5xl">{title}</h2>
        <p className="mt-4 text-base md:text-lg">{subtitle}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {buttons.map(({ label, href, variant }) => (
            <Link
              key={label}
              href={href}
              className={`rounded-lg px-6 py-3 text-sm font-semibold transition-colors md:text-base ${buttonStyles[variant]}`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}