import type { Metadata } from "next";
import OrgChart from "@/components/OrgChart";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Our Team | Department of Defence Production",
  description:
    "Leadership hierarchy of the Department of Defence Production, Ministry of Defence, Government of India.",
};

export default function OurTeamPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        <section className="bg-white pb-4 pt-14 text-center sm:pt-16">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <span className="mb-6 inline-block rounded-full border border-navy-800/15 bg-navy-050 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-navy-800">
              Executive Hierarchy
            </span>
            <h1 className="text-3xl font-bold text-navy-900 sm:text-4xl md:text-5xl">
              Our Leadership Team
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-700 sm:text-base">
              Ensuring excellence and industrial strength for India&rsquo;s
              national security through strategic governance and production
              management.
            </p>
          </div>
        </section>

        <section
          aria-label="Departmental organisation chart"
          className="w-full bg-slate-050 py-12 sm:py-16"
        >
          <OrgChart />
        </section>
      </main>
    </SkeletonLoading>
  );
}
