import type { Metadata } from "next";
import { ArrowUpDown, Bell, Download, ListFilter } from "lucide-react";

import { notices, noticeTabs, type Notice } from "@/lib/ordersNoticesData";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import PageHero from "@/components/shared/PageHero";
import PillTabs from "@/components/shared/PillTabs";
import { ToolbarButton } from "@/components/shared/ToolBarAtoms";
import PaginationFooter from "@/components/shared/PaginationFooter";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Orders and Notices | Department of Defence Production",
  description:
    "Official circulars, executive orders, and public notices from the Department of Defence Production.",
};

const columns: DataTableColumn<Notice>[] = [
  {
    key: "date",
    header: "Date",
    render: (n) => (
      <>
        <div className="font-semibold text-navy-900">{n.date}</div>
        <div className="text-xs text-slate-500">{n.ref}</div>
      </>
    ),
  },
  {
    key: "subject",
    header: "Subject",
    widthClass: "w-1/2",
    render: (n) => (
      <>
        <p className="cursor-pointer font-bold text-navy-800 hover:underline">
          {n.subject}
        </p>
        <p className="mt-1 max-w-xl text-xs text-slate-500">{n.summary}</p>
      </>
    ),
  },
  {
    key: "authority",
    header: "Issuing Authority",
    render: (n) => (
      <span
        className={`inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-medium ${n.authorityStyle}`}
      >
        {n.authority}
      </span>
    ),
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: (n) => (
      <button
        type="button"
        className="inline-flex items-center gap-1 text-sm font-semibold text-navy-800 transition-colors hover:text-gold-600"
      >
        <Download className="h-4 w-4" aria-hidden />
        {n.fileSize}
      </button>
    ),
  },
];

export default function OrdersAndNoticesPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/North%20Block%20of%20Secretariat%20Building%2C%20New%20Delhi.JPG"
          eyebrow="Official Documentation"
          title="Orders & Notices"
          description="Official circulars, executive orders, and public notices from the Department of Defence Production. Maintain compliance and stay updated with industrial defence standards."
        />

        <div className="border-b border-slate-100 bg-slate-050">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <PillTabs tabs={noticeTabs} />
            <div className="flex gap-2">
              <ToolbarButton label="Filter" icon={ListFilter} />
              <ToolbarButton label="Sort" icon={ArrowUpDown} />
            </div>
          </div>
        </div>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <DataTable
            columns={columns}
            data={notices}
            rowKey={(n) => n.id}
            headerVariant="muted"
            caption="Orders and notices"
            footer={
              <PaginationFooter
                note="Showing 1 to 5 of 124 results"
                currentPage={1}
                totalPages={25}
              />
            }
          />
        </section>

        <section className="bg-navy-800 py-10 text-white">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
            <div className="flex items-start gap-4">
              <div className="rounded-full bg-navy-700 p-3">
                <Bell className="h-7 w-7 text-gold-300" aria-hidden />
              </div>
              <div>
                <h3 className="mb-1 text-lg font-bold">Never miss an update</h3>
                <p className="text-sm text-slate-100/80">
                  Subscribe to receive real-time notifications of new orders and
                  circulars directly in your inbox.
                </p>
              </div>
            </div>
            {/* <SubscribeForm /> */}
          </div>
        </section>
      </main>
    </SkeletonLoading>
  );
}
