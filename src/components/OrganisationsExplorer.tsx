"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink, Search, SearchX } from "lucide-react";
import {
  organisations,
  OrgBadgeVariant,
  OrgCategory,
  orgCategoryTabs,
} from "@/lib/organisations";

const badgeStyles: Record<OrgBadgeVariant, string> = {
  blue: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-200",
  gold: "bg-gold-100 text-gold-600 ring-1 ring-inset ring-gold-300",
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  red: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-200",
};

export default function OrganisationsExplorer() {
  const [activeTab, setActiveTab] = useState<"all" | OrgCategory>("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return organisations.filter((org) => {
      const matchesTab = activeTab === "all" || org.category === activeTab;
      const matchesQuery =
        q.length === 0 ||
        org.name.toLowerCase().includes(q) ||
        org.description.toLowerCase().includes(q) ||
        org.badgeLabel.toLowerCase().includes(q);
      return matchesTab && matchesQuery;
    });
  }, [activeTab, query]);

  return (
    <section aria-labelledby="org-directory-heading">
      <h2 id="org-directory-heading" className="sr-only">
        Organisation directory
      </h2>

      {/* Tabs + search bar */}
      <div className="border-b border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="Filter organisations by type"
            className="flex flex-wrap gap-1"
          >
            {orgCategoryTabs.map((tab) => {
              const isActive = activeTab === tab.value;
              return (
                <button
                  key={tab.value}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.value)}
                  className={`rounded-sm px-3 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "border-b-2 border-gold-500 text-navy-800"
                      : "border-b-2 border-transparent text-slate-500 hover:text-navy-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search organisations..."
              aria-label="Search organisations"
              className="w-full rounded-sm border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-700 placeholder:text-slate-500 focus:outline-none focus-visible:outline-2 focus-visible:outline-navy-800"
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="mb-6 text-sm text-slate-500" aria-live="polite">
          Showing {filtered.length} of {organisations.length} organisations
        </p>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-sm border border-dashed border-slate-300 py-16 text-center">
            <SearchX className="h-8 w-8 text-slate-400" aria-hidden />
            <p className="text-sm font-semibold text-slate-700">
              No organisations match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveTab("all");
              }}
              className="text-sm font-semibold text-navy-800 hover:text-gold-600"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((org) => (
              <li key={org.id}>
                <article className="org-card bg-white border border-[#c4c6d4] rounded-xl p-4 flex flex-col justify-between transition-all duration-300 card-hover border-t-4 border-t-[#001d59] ">
                  <div>
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <h3 className="text-lg font-bold text-navy-900">
                        {org.name}
                      </h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${badgeStyles[org.badgeVariant]}`}
                      >
                        {org.badgeLabel}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 line-clamp-3">
                      {org.description}
                    </p>
                  </div>
                  <Link
                    href={org.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-gold-600"
                  >
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
