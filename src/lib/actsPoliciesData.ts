export interface Policy {
  id: string;
  name: string;
  summary: string;
  refNumber: string;
  effectiveDate: string;
  icon: "description" | "gavel" | "security" | "factory";
}

export const policies: Policy[] = [
  {
    id: "dpp-2025",
    name: "Defence Production Policy 2025",
    summary: "Self-reliance in defence manufacturing",
    refNumber: "MOD/DPP/2025-V1",
    effectiveDate: "01 Jan 2025",
    icon: "description",
  },
  {
    id: "procurement-amendment",
    name: "Procurement Acts (Amendment)",
    summary: "Revised acquisition procedures",
    refNumber: "ACT/PROC/2024/77",
    effectiveDate: "15 Nov 2024",
    icon: "gavel",
  },
  {
    id: "offsets-guideline",
    name: "Offsets Guideline Framework",
    summary: "Foreign direct investment policy",
    refNumber: "OFF/2023/GUIDE-9",
    effectiveDate: "22 Aug 2023",
    icon: "security",
  },
  {
    id: "msme-act",
    name: "MSME Defence Participation Act",
    summary: "Incentives for small industries",
    refNumber: "MSME/DEF/2024/02",
    effectiveDate: "10 May 2024",
    icon: "factory",
  },
];

export const policyStats = [
  {
    label: "Total Policies",
    value: "142",
    accentClass: "border-navy-800 text-navy-800",
  },
  {
    label: "Updated 2026",
    value: "18",
    accentClass: "border-gold-500 text-gold-600",
  },
  {
    label: "Active Mandates",
    value: "94%",
    accentClass: "border-emerald-600 text-emerald-700",
  },
  {
    label: "Under Review",
    value: "7",
    accentClass: "border-amber-500 text-amber-600",
  },
];
