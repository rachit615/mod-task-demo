import type { Metadata } from "next";
import Link from "next/link";
import { Download, Eye, FileText } from "lucide-react";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import PageHero from "@/components/shared/PageHero";
import { newsCategoryStyles, NewsItem, newsItems } from "@/lib/whatsnewData";
import PaginationFooter from "@/components/shared/PaginationFooter";
import { ToolbarButton } from "@/components/shared/ToolBarAtoms";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "What's New | Department of Defence Production",
  description:
    "Stay updated with the latest developments, announcements, and defence innovation milestones from the Department of Defence Production.",
};

const columns: DataTableColumn<NewsItem>[] = [
  {
    key: "date",
    header: "Date",
    widthClass: "whitespace-nowrap",
    render: (n) => <span className="text-slate-500">{n.date}</span>,
  },
  {
    key: "title",
    header: "Title / Announcement",
    widthClass: "w-1/2",
    render: (n) => (
      <>
        <Link
          href={n.href}
          className="font-semibold text-navy-800 hover:text-gold-600 hover:underline"
        >
          {n.title}
        </Link>
        <p className="mt-1 text-xs text-slate-500 line-clamp-1">{n.summary}</p>
      </>
    ),
  },
  {
    key: "category",
    header: "Category",
    render: (n) => (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${newsCategoryStyles[n.category]}`}
      >
        {n.category}
      </span>
    ),
  },
  {
    key: "action",
    header: "Action",
    align: "center",
    render: () => (
      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          title="View Details"
          className="text-navy-800 transition-colors hover:text-gold-600"
        >
          <Eye className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          title="Download PDF"
          className="text-navy-800 transition-colors hover:text-gold-600"
        >
          <FileText className="h-4 w-4" aria-hidden />
        </button>
      </div>
    ),
  },
];

export default function WhatsNewPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/The%20T-90%20Tanks%20Bheeshma%20passes%20through%20the%20Rajpath%20during%20the%2060th%20Republic%20Day%20Parade-2009%2C%20in%20New%20Delhi%20on%20January%2026%2C%202009.jpg"
          eyebrow="Updates & Announcements"
          title="What's New"
          description="Stay updated with the latest developments, announcements, and defence innovation milestones from the Department of Defence Production."
          height="md"
        />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="border-l-4 border-gold-500 pl-4 text-2xl font-bold text-navy-900">
                Latest Announcements
              </h2>
              <p className="mt-2 pl-4 text-sm text-slate-600">
                Browse the archive of official releases and notifications.
              </p>
            </div>
            <div className="flex gap-2">
              <ToolbarButton label="Filter" icon={FileText} />
              <ToolbarButton label="Export All" icon={Download} />
            </div>
          </div>

          <DataTable
            columns={columns}
            data={newsItems}
            rowKey={(n) => n.id}
            headerVariant="navy"
            caption="Latest announcements"
            footer={
              <PaginationFooter
                note="Showing 1-5 of 128 results"
                currentPage={1}
                totalPages={3}
              />
            }
          />
        </section>
      </main>
    </SkeletonLoading>
  );
}
