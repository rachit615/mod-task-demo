import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";

export interface HeroButton {
  label: string;
  href: string;
  icon?: LucideIcon;
  variant?: "primary" | "outline";
}

export interface PageHeroProps {
  image: string;
  eyebrow?: string;
  title: string;
  description: string;
  buttons?: HeroButton[];
  height?: "sm" | "md";
}

export default function PageHero({
  image,
  eyebrow,
  title,
  description,
  buttons,
  height = "sm",
}: PageHeroProps) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-navy-900 ${
        height === "md" ? "h-[420px] sm:h-[500px]" : "h-[340px] sm:h-[400px]"
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/75 to-navy-900/30" />

      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl border-l-4 border-gold-500 pl-5 sm:pl-6">
            {eyebrow && (
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-gold-300">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-sm text-slate-100/90 sm:text-base">
              {description}
            </p>

            {buttons && buttons.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {buttons.map((btn) => {
                  const Icon = btn.icon;
                  const isPrimary = (btn.variant ?? "primary") === "primary";
                  return (
                    <Link
                      key={btn.label}
                      href={btn.href}
                      className={`inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors ${
                        isPrimary
                          ? "bg-gold-500 text-navy-900 hover:bg-gold-300"
                          : "border border-white/70 text-white hover:bg-white hover:text-navy-900"
                      }`}
                    >
                      {Icon && <Icon className="h-4 w-4" aria-hidden />}
                      {btn.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
