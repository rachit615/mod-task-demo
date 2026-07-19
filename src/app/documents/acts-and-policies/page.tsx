import type { Metadata } from "next";
import {
  Download,
  FileText,
  Gavel,
  ShieldCheck,
  Factory,
  ExternalLink,
  Scale,
} from "lucide-react";

import { policies, policyStats, type Policy } from "@/lib/actsPoliciesData";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import { ToolbarButton } from "@/components/shared/ToolBarAtoms";
import StatBentoGrid from "@/components/shared/StatBentoGrid";
import PaginationFooter from "@/components/shared/PaginationFooter";
import PageHero from "@/components/shared/PageHero";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Acts and Policies | Department of Defence Production",
  description:
    "Legislative frameworks and policy guidelines governing defence production and procurement.",
};

const policyIcons = {
  description: FileText,
  gavel: Gavel,
  security: ShieldCheck,
  factory: Factory,
};

const columns: DataTableColumn<Policy>[] = [
  {
    key: "name",
    header: "Policy Name",
    widthClass: "w-1/2",
    render: (p) => {
      const Icon = policyIcons[p.icon];
      return (
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy-050 text-navy-800">
            <Icon className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="font-semibold text-navy-900">{p.name}</p>
            <p className="text-xs text-slate-500">{p.summary}</p>
          </div>
        </div>
      );
    },
  },
  {
    key: "ref",
    header: "Reference Number",
    render: (p) => <span className="text-slate-600">{p.refNumber}</span>,
  },
  {
    key: "effective",
    header: "Effective Date",
    render: (p) => <span className="text-slate-600">{p.effectiveDate}</span>,
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: () => (
      <button
        type="button"
        className="inline-flex items-center gap-2 rounded-sm bg-navy-050 px-4 py-2 text-xs font-bold text-navy-800 transition-colors hover:bg-navy-800 hover:text-white"
      >
        View Document
        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
      </button>
    ),
  },
];

export default function ActsAndPoliciesPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/Central%20dome%20of%20Secretariat%20Building%2C%20New%20Delhi.jpg"
          eyebrow="Official Repository"
          title="Acts & Policies"
          description="Legislative frameworks and policy guidelines governing defence production and procurement."
        />

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-navy-900">
                Policy Archives
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Explore current and archived legislative documents for defence
                sector operations.
              </p>
            </div>
            <div className="flex gap-2">
              <ToolbarButton label="Filter" icon={FileText} />
              <ToolbarButton label="Export List" icon={Download} />
            </div>
          </div>

          <StatBentoGrid stats={policyStats} />

          <DataTable
            columns={columns}
            data={policies}
            rowKey={(p) => p.id}
            headerVariant="navy"
            caption="Policy archives"
            footer={
              <PaginationFooter
                note="Showing 1-4 of 142 documents"
                currentPage={1}
                totalPages={3}
              />
            }
          />
        </section>

        <section className="bg-navy-050 py-14">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div>
              <h2 className="mb-4 text-2xl font-bold text-navy-900">
                Need Legal Clarification?
              </h2>
              <p className="mb-6 leading-relaxed text-slate-700">
                Our legal advisory team is available to assist defence
                contractors and government entities in interpreting the various
                acts and procurement policies.
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-sm bg-navy-800 px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors hover:bg-navy-700"
                >
                  Submit Inquiry
                </button>
                <button
                  type="button"
                  className="rounded-sm border-2 border-navy-800 bg-white px-6 py-3 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-050"
                >
                  Download FAQs
                </button>
              </div>
            </div>

            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-sm bg-navy-800 shadow-xl">
              <Scale className="h-16 w-16 text-white/30" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900/90 to-transparent p-6 text-white">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-gold-300">
                  Upcoming Webinar
                </p>
                <h3 className="mb-1 text-lg font-bold">
                  Defence Production Reform 2026
                </h3>
                <p className="text-xs italic text-slate-200">
                  Live session with the Policy Review Board
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </SkeletonLoading>
  );
}
