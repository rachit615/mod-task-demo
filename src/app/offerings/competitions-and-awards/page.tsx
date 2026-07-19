import type { Metadata } from "next";
import { Award, FileText } from "lucide-react";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import {
  categoryFilters,
  Competition,
  competitionCategoryStyles,
  competitions,
} from "@/lib/competetionsData";
import PageHero from "@/components/shared/PageHero";
import { FilterSelect } from "@/components/shared/ToolBarAtoms";
import PaginationFooter from "@/components/shared/PaginationFooter";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Competitions and Awards | Department of Defence Production",
  description:
    "Awards, innovation challenges, grants and fellowships recognising excellence in India's defence production ecosystem.",
};

const columns: DataTableColumn<Competition>[] = [
  {
    key: "name",
    header: "Name",
    widthClass: "w-1/2",
    render: (c) => (
      <>
        <div className="font-semibold text-navy-900">{c.name}</div>
        <p className="mt-1 text-xs text-slate-500 line-clamp-2">{c.summary}</p>
      </>
    ),
  },
  {
    key: "category",
    header: "Category",
    render: (c) => (
      <span
        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${competitionCategoryStyles[c.category]}`}
      >
        {c.category}
      </span>
    ),
  },
  {
    key: "deadline",
    header: "Submission Deadline",
    render: (c) => (
      <span className={c.open ? "font-bold text-red-600" : "text-slate-400"}>
        {c.deadline}
      </span>
    ),
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: (c) =>
      c.open ? (
        <button
          type="button"
          className="rounded-sm bg-navy-800 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-navy-700"
        >
          Apply Now
        </button>
      ) : (
        <span className="text-xs font-semibold uppercase text-slate-400">
          Closed
        </span>
      ),
  },
];

export default function CompetitionsAndAwardsPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/Dual%20Tejas%20sortie%20during%20SQ%2018%20commissioning%20ceremony.jpg"
          eyebrow="Recognising Excellence"
          title="Competitions & Awards"
          description="Awards, innovation challenges and grants that recognise excellence and accelerate indigenous defence technology across industry, academia and the start-up ecosystem."
          buttons={[
            { label: "View All Openings", href: "#openings", icon: Award },
            {
              label: "Guidelines",
              href: "#",
              icon: FileText,
              variant: "outline",
            },
          ]}
        />

        <div className="border-b border-slate-100 bg-slate-050">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
            <FilterSelect
              label="Filter by category"
              options={categoryFilters}
            />
            <p className="text-sm text-slate-600">
              Showing <span className="font-bold">{competitions.length}</span>{" "}
              open opportunities
            </p>
          </div>
        </div>

        <section
          id="openings"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <DataTable
            columns={columns}
            data={competitions}
            rowKey={(c) => c.id}
            headerVariant="muted"
            caption="Competitions and awards"
            footer={
              <PaginationFooter
                note="Open only to eligible Indian entities and citizens as per individual scheme guidelines."
                currentPage={1}
                totalPages={2}
              />
            }
          />
        </section>
      </main>
    </SkeletonLoading>
  );
}
