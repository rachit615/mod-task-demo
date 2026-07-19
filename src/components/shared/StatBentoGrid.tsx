export interface BentoStat {
  label: string;
  value: string;
  accentClass: string; // e.g. "border-navy-800 text-navy-800"
}

export default function StatBentoGrid({ stats }: { stats: BentoStat[] }) {
  return (
    <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`rounded-sm border-l-4 bg-white p-5 shadow-sm ${stat.accentClass}`}
        >
          <p className="mb-1 text-xs font-semibold text-slate-500">
            {stat.label}
          </p>
          <p className="text-2xl font-bold">{stat.value}</p>
        </div>
      ))}
    </div>
  );
}
