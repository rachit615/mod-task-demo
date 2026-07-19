import type { Metadata } from "next";
import Image from "next/image";
import OrganisationsExplorer from "@/components/OrganisationsExplorer";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

export const metadata: Metadata = {
  title: "Our Organisations | Department of Defence Production",
  description:
    "Explore DPSUs, attached offices and autonomous institutes under the Department of Defence Production, Ministry of Defence.",
};

export default function OurOrganisationsPage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy-900">
          <div className="absolute inset-0">
            <Image
              src="/images/rajnath_singh_and_sanjay_seth.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[85%_top] opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/85 to-navy-900/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/70 via-transparent to-navy-900/40" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
            <h1 className="text-3xl font-bold text-white sm:text-4xl md:text-5xl">
              Our Organisations
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-slate-100/90 sm:text-base">
              Committed to self-reliance and excellence in defence production,
              our ecosystem spans through elite DPSUs, specialized offices, and
              advanced research institutes.
            </p>
          </div>
        </section>

        <OrganisationsExplorer />
      </main>
    </SkeletonLoading>
  );
}
