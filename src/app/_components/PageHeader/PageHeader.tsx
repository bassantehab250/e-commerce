
import Link from "next/link";
import type { IconType } from "react-icons";

interface Crumb {
  label: string;
  href?: string;
}

export default function PageHeader({
  breadcrumb,
  title,
  subtitle,
  image,
  icon: Icon,
  theme = "green",
}: {
  breadcrumb: Crumb[];
  title: string;
  subtitle: string;
  image?: string;
  icon?: IconType;
  theme?: "green" | "purple";
}) {
  const colors = {
    green: "bg-linear-to-br from-green-600 to-green-400",
    purple: "bg-linear-to-br from-violet-600 to-purple-400",
  };

  return (
    <header className={`${colors[theme]} py-10 text-white`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <nav className="flex flex-wrap items-center gap-2 text-sm text-white/80">
          {breadcrumb.map(({ label, href }, i) => (
            <span key={label} className="flex items-center gap-2">
              {i > 0 && "/"}
              {href ? (
                <Link href={href} className="hover:text-white">
                  {label}
                </Link>
              ) : (
                <span className="font-medium text-white">{label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="mt-6 flex items-center gap-5">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-4xl shadow-lg">
            {image ? (
              <img
                src={image}
                alt={title}
                className="h-14 w-14 rounded object-cover"
              />
            ) : (
              Icon && <Icon />
            )}
          </div>

          <div>
            <h1 className="text-3xl font-bold md:text-5xl">
              {title}
            </h1>
            <p className="mt-1 text-white/90 md:text-lg">
              {subtitle}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
