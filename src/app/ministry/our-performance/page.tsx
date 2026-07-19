import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowRight,
  CalendarDays,
  Download,
  Info,
  ListFilter,
  MapPin,
} from "lucide-react";
import CircularProgress from "@/components/CircularProgress";
import {
  ringMetrics,
  idexMetric,
  corridors,
  iprRows,
  iprPercent,
  iprUpdated,
  impactStats,
  impactProgress,
  type UpdateFrequency,
} from "@/lib/performance";
import SkeletonLoading from "@/components/shared/SkeletonLoading";

const frequencyMeta: Record<
  UpdateFrequency,
  { label: string; icon: typeof AlertCircle; dot: string; icon_color: string }
> = {
  weekly: {
    label: "Weekly Update",
    icon: AlertCircle,
    dot: "bg-red-600",
    icon_color: "text-red-600",
  },
  monthly: {
    label: "Monthly Update",
    icon: CalendarDays,
    dot: "bg-amber-500",
    icon_color: "text-amber-500",
  },
  quarterly: {
    label: "Quarterly Update",
    icon: Info,
    dot: "bg-navy-800",
    icon_color: "text-navy-800",
  },
};

export const metadata: Metadata = {
  title: "Departmental Performance & Insights | DDP Portal",
  description:
    "Real-time monitoring of strategic defence production metrics, export targets, and innovation milestones across the Ministry of Defence ecosystem.",
};

export default function OurPerformancePage() {
  return (
    <SkeletonLoading>
      <main id="main-content" className="flex-1 bg-slate-050">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          {/* Page header */}
          <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="mb-2 text-3xl font-bold text-navy-900 sm:text-4xl">
                Departmental Performance &amp; Insights
              </h1>
              <p className="max-w-2xl text-sm text-slate-700 sm:text-base">
                Real-time monitoring of strategic defence production metrics,
                export targets, and innovation milestones across the Ministry of
                Defence ecosystem.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-800 transition-colors hover:bg-navy-050"
              >
                <Download className="h-4 w-4" aria-hidden />
                Export PDF
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded-sm bg-navy-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
              >
                <ListFilter className="h-4 w-4" aria-hidden />
                Filter Years
              </button>
            </div>
          </header>

          {/* Legend */}
          <div className="mb-8 flex flex-wrap gap-6 border-y border-slate-100 py-4">
            {(Object.keys(frequencyMeta) as UpdateFrequency[]).map((key) => (
              <div key={key} className="flex items-center gap-2">
                <span
                  className={`h-3 w-3 rounded-full ${frequencyMeta[key].dot}`}
                  aria-hidden
                />
                <span className="text-sm font-semibold text-slate-600">
                  {frequencyMeta[key].label}
                </span>
              </div>
            ))}
          </div>

          {/* Performance grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Ring metric cards: Export, Production */}
            {ringMetrics.map((metric) => {
              const freq = frequencyMeta[metric.frequency];
              const FreqIcon = freq.icon;
              return (
                <article
                  key={metric.id}
                  className="relative flex flex-col gap-5 overflow-hidden rounded-sm border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-1 bg-gold-500"
                    aria-hidden
                  />
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-sm font-bold uppercase tracking-tight text-navy-900">
                        {metric.title}
                      </h2>
                      <p className="mt-1 inline-block rounded-sm bg-navy-050 px-2 py-0.5 text-xs font-semibold text-navy-800">
                        {metric.tag}
                      </p>
                    </div>
                    <FreqIcon
                      className={`h-5 w-5 ${freq.icon_color}`}
                      aria-label={freq.label}
                    />
                  </div>

                  <CircularProgress
                    percent={metric.percent}
                    valueLabel={metric.valueLabel}
                    subLabel={metric.valueSubLabel}
                    ringColorClass={
                      metric.id === "exports"
                        ? "text-gold-500"
                        : "text-navy-800"
                    }
                  />

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">
                        {metric.targetLabel}
                      </span>
                      <span className="font-bold text-navy-900">
                        {metric.targetValue}
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100">
                      <div
                        className={`h-2 rounded-full ${metric.barColor}`}
                        style={{ width: `${metric.percent}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-xs italic text-slate-500">
                        Updated: {metric.updated}
                      </span>
                      <button
                        type="button"
                        className="flex items-center gap-1 text-sm font-bold text-navy-800 hover:underline"
                      >
                        View Details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}

            {/* iDEX Innovation */}
            <article className="relative flex flex-col gap-5 overflow-hidden rounded-sm border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
              <span
                className="absolute inset-x-0 top-0 h-1 bg-emerald-500"
                aria-hidden
              />
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-tight text-navy-900">
                    iDEX Innovation
                  </h2>
                  <p className="mt-1 inline-block rounded-sm bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                    Active Projects
                  </p>
                </div>
                <Info
                  className="h-5 w-5 text-navy-800"
                  aria-label="Quarterly update"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="rounded-sm bg-slate-050 p-4 text-center">
                  <p className="text-xl font-bold text-navy-900">
                    {idexMetric.innovators}
                  </p>
                  <p className="text-[11px] font-bold uppercase text-slate-500">
                    Innovators
                  </p>
                </div>
                <div className="rounded-sm bg-slate-050 p-4 text-center">
                  <p className="text-xl font-bold text-navy-900">
                    {idexMetric.contracts}
                  </p>
                  <p className="text-[11px] font-bold uppercase text-slate-500">
                    Contracts
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">
                    {idexMetric.entitiesLabel}
                  </span>
                  <span className="font-bold text-navy-900">
                    {idexMetric.entitiesValue}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-emerald-500"
                    style={{ width: `${idexMetric.percent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs italic text-slate-500">
                    Updated: {idexMetric.updated}
                  </span>
                  <button
                    type="button"
                    className="flex items-center gap-1 text-sm font-bold text-navy-800 hover:underline cursor-pointer"
                  >
                    View Details
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              </div>
            </article>

            {/* Strategic Defence Corridors (spans 2 cols) */}
            <article className="relative overflow-hidden rounded-sm border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md md:col-span-2">
              <span
                className="absolute inset-x-0 top-0 h-1 bg-gold-500"
                aria-hidden
              />
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-tight text-navy-900">
                    Strategic Defence Corridors
                  </h2>
                  <p className="text-sm text-slate-600">
                    Infrastructure investment and MOU progress across UP and
                    Tamil Nadu hubs.
                  </p>
                </div>
                <CalendarDays
                  className="h-5 w-5 text-amber-500"
                  aria-label="Monthly update"
                />
              </div>

              <div className="grid gap-8 md:grid-cols-2">
                {corridors.map((corridor) => (
                  <div key={corridor.name} className="space-y-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-navy-800" aria-hidden />
                      <span className="font-bold text-navy-900">
                        {corridor.name}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">MoUs Signed</span>
                        <span className="font-bold text-navy-900">
                          {corridor.mous}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-500">
                          Actual Investment
                        </span>
                        <span className="font-bold text-emerald-700">
                          {corridor.investment}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full rounded-full bg-slate-100">
                        <div
                          className={`h-1.5 rounded-full ${corridor.barColor}`}
                          style={{ width: `${corridor.percent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* IPR & IP Management */}
            <article className="relative flex flex-col gap-5 overflow-hidden rounded-sm border border-slate-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md">
              <span
                className="absolute inset-x-0 top-0 h-1 bg-emerald-500"
                aria-hidden
              />
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-sm font-bold uppercase tracking-tight text-navy-900">
                    IPR &amp; IP Management
                  </h2>
                  <p className="mt-1 inline-block rounded-sm bg-emerald-600 px-2 py-0.5 text-xs font-semibold text-white">
                    Raksha Gyan Shakti
                  </p>
                </div>
                <CalendarDays
                  className="h-5 w-5 text-amber-500"
                  aria-label="Monthly update"
                />
              </div>

              <div className="space-y-3 py-1">
                {iprRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-slate-100 pb-2 last:border-0"
                  >
                    <span className="text-sm text-slate-600">{row.label}</span>
                    <span
                      className={`font-bold ${
                        row.emphasis === "success"
                          ? "text-emerald-700"
                          : "text-navy-900"
                      }`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                <div className="mb-2 h-2 w-full rounded-full bg-slate-100">
                  <div
                    className="h-2 rounded-full bg-emerald-500"
                    style={{ width: `${iprPercent}%` }}
                  />
                </div>
                <p className="text-xs italic text-slate-500">
                  Last Update: {iprUpdated}
                </p>
              </div>
            </article>
          </div>

          {/* Strategic Impact Summary */}
          <section className="relative mt-12 overflow-hidden rounded-sm bg-navy-900 p-6 sm:p-10">
            <div className="relative z-10 grid items-center gap-10 md:grid-cols-2">
              <div>
                <h2 className="mb-4 text-2xl font-bold text-gold-300 sm:text-3xl">
                  Strategic Impact Summary
                </h2>
                <p className="mb-6 leading-relaxed text-slate-100/90">
                  The Department of Defence Production continues to drive
                  India&rsquo;s journey toward &ldquo;Aatmanirbhar Bharat&rdquo;
                  in the defence sector. Our modernised tracking systems provide
                  transparent insights into indigenous manufacturing, export
                  excellence, and the rapid adoption of Artificial Intelligence
                  across naval, land, and aerial platforms.
                </p>
                <div className="flex flex-wrap gap-4">
                  {impactStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-sm border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                    >
                      <span className="block text-xl font-bold text-gold-300">
                        {stat.value}
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-white/90">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center">
                <div className="w-full max-w-sm rounded-sm bg-white p-6 shadow-xl">
                  <h3 className="mb-4 border-b border-slate-100 pb-2 font-bold text-navy-900">
                    Overall Progress 2024-26
                  </h3>
                  <div className="space-y-4">
                    {impactProgress.map((row) => (
                      <div key={row.label}>
                        <div className="mb-1 flex justify-between text-sm text-slate-700">
                          <span>{row.label}</span>
                          <span className="font-bold text-emerald-700">
                            {row.delta}
                          </span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full ${row.barColor}`}
                            style={{ width: `${row.percent}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-6 w-full rounded-sm bg-navy-800 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-700"
                  >
                    Download Full Report
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </SkeletonLoading>
  );
}
