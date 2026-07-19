export type UpdateFrequency = "weekly" | "monthly" | "quarterly";

export interface RingMetric {
  id: string;
  title: string;
  tag: string;
  frequency: UpdateFrequency;
  valueLabel: string;
  valueSubLabel: string;
  percent: number;
  targetLabel: string;
  targetValue: string;
  barColor: string;
  updated: string;
}

export const ringMetrics: RingMetric[] = [
  {
    id: "exports",
    title: "Defence Export",
    tag: "FY 2026-27",
    frequency: "weekly",
    valueLabel: "\u20B97,971",
    valueSubLabel: "Cr Achieved",
    percent: 20,
    targetLabel: "Annual Target:",
    targetValue: "\u20B940,000 Cr",
    barColor: "bg-gold-500",
    updated: "09/07/2026",
  },
  {
    id: "production",
    title: "Production",
    tag: "FY 2025-26",
    frequency: "quarterly",
    valueLabel: "\u20B91,77,995",
    valueSubLabel: "Cr Value",
    percent: 93,
    targetLabel: "Target:",
    targetValue: "\u20B91,90,000 Cr",
    barColor: "bg-navy-800",
    updated: "02/07/2026",
  },
];

export interface IdexMetric {
  innovators: string;
  contracts: string;
  entitiesLabel: string;
  entitiesValue: string;
  percent: number;
  updated: string;
}

export const idexMetric: IdexMetric = {
  innovators: "836",
  contracts: "560",
  entitiesLabel: "Startups/MSMEs:",
  entitiesValue: "102+ Entities",
  percent: 75,
  updated: "01/07/2026",
};

export interface Corridor {
  name: string;
  mous: string;
  investment: string;
  percent: number;
  barColor: string;
}

export const corridors: Corridor[] = [
  {
    name: "Uttar Pradesh Corridor",
    mous: "207",
    investment: "\u20B94,374 Cr",
    percent: 65,
    barColor: "bg-navy-800",
  },
  {
    name: "Tamil Nadu Corridor",
    mous: "94",
    investment: "\u20B95,084 Cr",
    percent: 82,
    barColor: "bg-gold-500",
  },
];

export interface IprRow {
  label: string;
  value: string;
  emphasis?: "success";
}

export const iprRows: IprRow[] = [
  { label: "IPR Filed", value: "7,341" },
  { label: "IPR Granted", value: "3,404", emphasis: "success" },
  { label: "2027 Target", value: "8,072" },
];

export const iprPercent = 85;
export const iprUpdated = "01/07/2026";

export interface ImpactStat {
  value: string;
  label: string;
}

export const impactStats: ImpactStat[] = [
  { value: "154+", label: "AI Projects Initiated" },
  { value: "\u20B932,299 Cr", label: "Proposed Investments" },
];

export interface ImpactProgress {
  label: string;
  delta: string;
  percent: number;
  barColor: string;
}

export const impactProgress: ImpactProgress[] = [
  {
    label: "Export Growth",
    delta: "+24%",
    percent: 78,
    barColor: "bg-emerald-500",
  },
  {
    label: "Indigenization",
    delta: "+31%",
    percent: 89,
    barColor: "bg-gold-500",
  },
  {
    label: "Innovation Output",
    delta: "+18%",
    percent: 62,
    barColor: "bg-sky-500",
  },
];
