import type { LucideIcon } from "lucide-react";

export function FilterSelect({
  label,
  options,
}: {
  label: string;
  options: string[];
}) {
  return (
    <label className="sr-only">
      {label}
      <select className="not-sr-only rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:outline-none focus-visible:outline-2 focus-visible:outline-navy-800">
        {options.map((opt) => (
          <option key={opt}>{opt}</option>
        ))}
      </select>
    </label>
  );
}

export function ToolbarButton({
  label,
  icon: Icon,
  variant = "outline",
}: {
  label: string;
  icon: LucideIcon;
  variant?: "outline" | "solid";
}) {
  return (
    <button
      type="button"
      className={`flex items-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold transition-colors ${
        variant === "solid"
          ? "bg-navy-800 text-white hover:bg-navy-700"
          : "border border-slate-300 bg-white text-navy-800 hover:bg-navy-050"
      }`}
    >
      <Icon className="h-4 w-4" aria-hidden />
      {label}
    </button>
  );
}
