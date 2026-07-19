import Link from "next/link";
import { FileText, Newspaper } from "lucide-react";
import { whatsNew, recentDocuments } from "@/lib/data";

export default function NewsSection() {
  return (
    <section aria-labelledby="news-heading" className="bg-white py-14">
      <h2 id="news-heading" className="sr-only">
        Latest news and documents
      </h2>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-5 flex items-center justify-between border-b-2 border-navy-800 pb-3">
            <span className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <Newspaper className="h-5 w-5 text-gold-600" aria-hidden />
              What&rsquo;s New
            </span>
            <Link href="#" className="text-sm font-semibold text-navy-800 hover:text-gold-600">
              View more
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {whatsNew.map((item, i) => (
              <li key={i} className="py-3">
                <Link href={item.href} className="text-sm leading-relaxed text-slate-700 hover:text-navy-800 hover:underline">
                  {item.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-5 flex items-center justify-between border-b-2 border-navy-800 pb-3">
            <span className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <FileText className="h-5 w-5 text-gold-600" aria-hidden />
              Recent Documents
            </span>
            <Link href="#" className="text-sm font-semibold text-navy-800 hover:text-gold-600">
              View more
            </Link>
          </div>
          <ul className="divide-y divide-slate-100">
            {recentDocuments.map((doc, i) => (
              <li key={i} className="py-3">
                <span className="mb-1 block text-xs font-bold uppercase tracking-wide text-gold-600">
                  {doc.category}
                </span>
                <Link href={doc.href} className="text-sm leading-relaxed text-slate-700 hover:text-navy-800 hover:underline">
                  {doc.text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
