import type { Metadata } from "next";
import { Compass, FileText, Shield, FlaskConical, Users } from "lucide-react";
import {
  vacancies,
  departmentFilters,
  locationFilters,
  benefits,
  type Vacancy,
} from "@/lib/careersData";
import DataTable, { DataTableColumn } from "@/components/shared/DataTable";
import PageHero from "@/components/shared/PageHero";
import { FilterSelect } from "@/components/shared/ToolBarAtoms";
import PaginationFooter from "@/components/shared/PaginationFooter";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Careers | Department of Defence Production",
  description:
    "Explore career opportunities and contribute to India's defence production ecosystem.",
};

const benefitIcons = { shield: Shield, flask: FlaskConical, users: Users };

const columns: DataTableColumn<Vacancy>[] = [
  {
    key: "post",
    header: "Post Name",
    render: (v) => (
      <>
        <div className="font-semibold text-navy-900">{v.postName}</div>
        <div className="text-xs text-slate-500">Post Code: {v.postCode}</div>
      </>
    ),
  },
  {
    key: "department",
    header: "Department",
    render: (v) => <span className="text-slate-600">{v.department}</span>,
  },
  {
    key: "location",
    header: "Location",
    render: (v) => <span className="text-slate-600">{v.location}</span>,
  },
  {
    key: "closing",
    header: "Closing Date",
    render: (v) => (
      <span
        className={`font-bold ${v.urgent ? "text-red-600" : "text-slate-700"}`}
      >
        {v.closingDate}
      </span>
    ),
  },
  {
    key: "action",
    header: "Action",
    align: "right",
    render: () => (
      <button
        type="button"
        className="rounded-sm bg-navy-800 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-navy-700"
      >
        Apply Now
      </button>
    ),
  },
];

export default function CareersPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <PageHero
          image="https://commons.wikimedia.org/wiki/Special:FilePath/Hawk%20production%20at%20HAL.JPG"
          eyebrow="Careers at DDP"
          title="Join Our Team"
          description="Explore career opportunities and contribute to India's defence production ecosystem. Work with cutting-edge technology and serve the nation's security interests."
          buttons={[
            { label: "View All Openings", href: "#openings", icon: Compass },
            {
              label: "Recruitment Rules",
              href: "#",
              icon: FileText,
              variant: "outline",
            },
          ]}
        />

        <div className="border-b border-slate-100 bg-slate-050">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-4 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-2">
              <FilterSelect
                label="Filter by department"
                options={departmentFilters}
              />
              <FilterSelect
                label="Filter by location"
                options={locationFilters}
              />
            </div>
            <p className="text-sm text-slate-600">
              Showing <span className="font-bold">{vacancies.length}</span> open
              vacancies
            </p>
          </div>
        </div>

        <section
          id="openings"
          className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        >
          <DataTable
            columns={columns}
            data={vacancies}
            rowKey={(v) => v.id}
            headerVariant="muted"
            caption="Current job openings"
            footer={
              <PaginationFooter
                note="Only Indian nationals are eligible to apply for these positions."
                currentPage={1}
                totalPages={3}
              />
            }
          />
        </section>

        <section className="bg-navy-900 py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-center text-2xl font-bold sm:text-3xl">
              Why Work with DDP?
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {benefits.map((b) => {
                const Icon = benefitIcons[b.icon];
                return (
                  <div
                    key={b.title}
                    className="rounded-sm border border-white/15 p-6 transition-colors hover:bg-white/5"
                  >
                    <Icon className="mb-4 h-9 w-9 text-gold-300" aria-hidden />
                    <h3 className="mb-2 text-lg font-bold">{b.title}</h3>
                    <p className="text-sm text-slate-100/80">{b.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </SkeletonLoading>
  );
}
