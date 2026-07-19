import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section aria-labelledby="about-heading" className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <blockquote className="mb-14 border-l-4 border-gold-500 bg-navy-050 px-6 py-6 sm:px-10 sm:py-8">
          <p className="text-lg font-medium leading-relaxed text-navy-900 sm:text-xl">
            &ldquo;Today&rsquo;s India thinks fast, thinks far and takes quick
            decisions like a fighter pilot. We are taking rapid strides to be
            among the largest defence manufacturing countries. Our private
            sector is playing a crucial role.&rdquo;
          </p>
          <footer className="mt-4 text-sm font-semibold text-slate-500">
            Prime Minister Narendra Modi · Aero India, 13.02.2023
          </footer>
        </blockquote>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2
              id="about-heading"
              className="text-2xl font-bold text-navy-900 sm:text-3xl"
            >
              About the Department
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-700">
              The Department of Defence Production (DDP) is set up with the twin
              objectives of developing a robust production infrastructure and
              achieving substantive self-reliance in the design, development and
              production of defence equipment, weapon systems and platforms.
              Over the years, the Department has established wide-ranging
              production facilities through Defence Public Sector Undertakings
              (DPSUs) and, from 2001 onwards, through licensed private-sector
              companies.
            </p>
            <Link
              href="#"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Read more about the Department
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { label: "Our Team", href: "/ministry/our-team" },
                {
                  label: "Our Organisations",
                  href: "/ministry/our-organisations",
                },
                { label: "Our Performance", href: "/ministry/our-performance" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-sm border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-800 hover:bg-navy-050"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-1">
            {[
              {
                name: "Shri Rajnath Singh",
                role: "Raksha Mantri",
                imgPath: "/images/rajnath_singh.jpg",
              },
              {
                name: "Shri Sanjay Seth",
                role: "Raksha Rajya Mantri",
                imgPath: "/images/sanjay_seth.jpg",
              },
            ].map((leader) => (
              <Link
                key={leader.name}
                href="#"
                className="group h-max flex flex-col items-center rounded-sm border border-slate-100 bg-slate-050 px-3 py-6 text-center transition-colors"
              >
                <div className="w-32 h-32 mx-auto relative rounded-[4px] mb-4 border-4 border-gold-300 overflow-hidden">
                  <Image
                    src={leader.imgPath}
                    fill
                    className="object-cover"
                    alt="A professional headshot of the Indian Defence Minister in official attire, set against a blurred background of the national flag, high-resolution and dignified lighting"
                  />
                </div>

                <span className="text-sm font-semibold text-navy-900 group-hover:text-gold-600">
                  {leader.name}
                </span>
                <span className="mt-1 text-xs uppercase tracking-wide text-slate-500">
                  {leader.role}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
