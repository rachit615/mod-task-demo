import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { keyOfferings } from "@/lib/data";

export default function KeyOfferings() {
  return (
    <section aria-labelledby="offerings-heading" className="bg-slate-050 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 id="offerings-heading" className="text-2xl font-bold text-navy-900 sm:text-3xl">
            Key Offerings
          </h2>
          <Link href="#" className="hidden text-sm font-semibold text-navy-800 hover:text-gold-600 sm:block">
            View all schemes
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {keyOfferings.map((offering) => (
            <Link
              key={offering.title}
              href={offering.href}
              className="group flex flex-col justify-between rounded-sm border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:shadow-md"
            >
              <div>
                <div className="mb-4 h-1 w-10 bg-gold-500" aria-hidden />
                <h3 className="text-lg font-bold text-navy-900">{offering.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {offering.description}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-800 group-hover:text-gold-600">
                Explore
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
