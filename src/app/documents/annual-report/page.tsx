import type { Metadata } from "next";
import { Download, FileText, Info, Search } from "lucide-react";

import { annualReports, type AnnualReport } from "@/lib/annualReportsData";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import PageHero from "@/components/shared/PageHero";
import { ToolbarButton } from "@/components/shared/ToolBarAtoms";
import PaginationFooter from "@/components/shared/PaginationFooter";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Annual Reports | Department of Defence Production",
  description:
    "Comprehensive reviews of the Department of Defence Production's annual performance and strategic goals.",
};

const columns: DataTableColumn<AnnualReport>[] = [
  {
    key: "year",
    header: "Year",
    widthClass: "whitespace-nowrap",
    render: (r) => (
      <span className="font-semibold text-navy-900">{r.year}</span>
    ),
  },
  {
    key: "title",
    header: "Report Title",
    widthClass: "w-1/2",
    render: (r) => (
      <div className="flex items-center gap-3">
        <FileText className="h-5 w-5 shrink-0 text-red-600" aria-hidden />
        <div>
          <p className="font-semibold text-navy-900">{r.title}</p>
          <p className="text-xs text-slate-500">{r.published}</p>
        </div>
      </div>
    ),
  },
  {
    key: "languages",
    header: "Language",
    align: "center",
    render: (r) => (
      <span className="inline-flex items-center rounded-full bg-navy-050 px-2.5 py-0.5 text-xs font-medium text-navy-800">
        {r.languages}
      </span>
    ),
  },
  {
    key: "size",
    header: "Size",
    align: "right",
    render: (r) => <span className="text-slate-500">{r.size}</span>,
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: () => (
      <button
        type="button"
        className="inline-flex items-center gap-1 text-sm font-bold text-navy-800 transition-colors hover:text-gold-600"
      >
        Download
        <Download className="h-4 w-4" aria-hidden />
      </button>
    ),
  },
];

export default function AnnualReportPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/Delhi%2C%20India%2C%20Secretariat%20Building%20(Central%20Secretariat).jpg"
          eyebrow="Institutional Accountability"
          title="Annual Reports"
          description="Comprehensive reviews of the Department of Defence Production's annual performance and strategic goals, ensuring transparency and institutional accountability."
        />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-xl font-bold text-navy-900">
                Publication Archive
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Access historical and current fiscal year performance documents.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden
                />
                <input
                  type="search"
                  placeholder="Search reports..."
                  aria-label="Search reports"
                  className="w-56 rounded-sm border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-navy-800"
                />
              </div>
              <ToolbarButton label="Filter" icon={FileText} />
            </div>
          </div>

          <DataTable
            columns={columns}
            data={annualReports}
            rowKey={(r) => r.id}
            headerVariant="muted"
            caption="Annual report archive"
            footer={
              <PaginationFooter
                note="Showing 1 to 5 of 18 entries"
                currentPage={1}
                totalPages={4}
              />
            }
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="flex gap-4 rounded-sm border-l-4 border-gold-500 bg-slate-050 p-6">
              <Info className="h-8 w-8 shrink-0 text-gold-600" aria-hidden />
              <div>
                <h3 className="mb-2 text-lg font-bold text-navy-900">
                  Request Physical Copies
                </h3>
                <p className="mb-4 text-sm text-slate-600">
                  Official physical copies of major annual reports can be
                  requested by registered defence contractors or government
                  agencies through the strategic document portal.
                </p>
                <button
                  type="button"
                  className="text-sm font-bold text-navy-800 underline decoration-2 underline-offset-2 hover:text-gold-600"
                >
                  Inquiry Form →
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-sm bg-navy-800 p-6 text-white">
              <h3 className="mb-2 text-lg font-bold text-gold-300">
                Quarterly Briefings
              </h3>
              <p className="mb-4 text-sm text-slate-100/80">
                Looking for mid-year updates? Access our quarterly production
                and modernisation briefings.
              </p>
              <button
                type="button"
                className="w-fit rounded-sm bg-white px-5 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-gold-300"
              >
                View Briefings
              </button>
            </div>
          </div>
        </section>
      </main>
    </SkeletonLoading>
  );
}
