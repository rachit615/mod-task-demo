import Link from "next/link";
import { importantLinks, dpsus } from "@/lib/data";

export default function LinksAndPartners() {
  return (
    <>
      <section aria-labelledby="links-heading" className="bg-slate-050 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="links-heading" className="mb-5 text-lg font-bold text-navy-900">
            Important Links
          </h2>
          <div className="flex flex-wrap gap-3">
            {importantLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:border-navy-800 hover:bg-navy-800 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="dpsu-heading" className="border-y border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="dpsu-heading" className="mb-6 text-center text-sm font-bold uppercase tracking-wide text-slate-500">
            Defence Public Sector Undertakings &amp; Autonomous Institutes
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {dpsus.map((name) => (
              <li
                key={name}
                className="rounded-sm border border-slate-100 px-4 py-2 text-xs font-semibold text-slate-700"
              >
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
