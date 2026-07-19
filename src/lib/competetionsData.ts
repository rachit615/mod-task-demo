export type CompetitionCategory =
  | "Award"
  | "Challenge"
  | "Grant"
  | "Fellowship";

export interface Competition {
  id: string;
  name: string;
  summary: string;
  category: CompetitionCategory;
  deadline: string;
  open: boolean;
  href: string;
}

export const competitions: Competition[] = [
  {
    id: "rm-awards",
    name: "Raksha Mantri Awards for Excellence",
    summary:
      "Recognises outstanding contributions by DPSUs, Ordnance Factories and private industry to indigenous defence production.",
    category: "Award",
    deadline: "31 Aug 2026",
    open: true,
    href: "#",
  },
  {
    id: "idex-prime",
    name: "iDEX Prime Challenge",
    summary:
      "Funding up to \u20B91.5 Cr for start-ups developing deep-tech solutions for the Armed Forces.",
    category: "Challenge",
    deadline: "15 Sep 2026",
    open: true,
    href: "#",
  },
  {
    id: "aditi-grant",
    name: "ADITI Scheme Innovation Grant",
    summary:
      "Grants for critical and strategic defence technology projects under the ADITI framework.",
    category: "Grant",
    deadline: "10 Aug 2026",
    open: true,
    href: "#",
  },
  {
    id: "dare-fellowship",
    name: "Defence Research Fellowship (DARE)",
    summary:
      "A two-year fellowship for early-career researchers in materials science and propulsion systems.",
    category: "Fellowship",
    deadline: "22 Jul 2026",
    open: false,
    href: "#",
  },
  {
    id: "swavlamban",
    name: "SWAVLAMBAN Innovation Challenge",
    summary:
      "Annual naval innovation challenge inviting solutions for autonomous and unmanned maritime systems.",
    category: "Challenge",
    deadline: "05 Oct 2026",
    open: true,
    href: "#",
  },
];

export const categoryFilters = [
  "All Categories",
  "Award",
  "Challenge",
  "Grant",
  "Fellowship",
];

export const competitionCategoryStyles: Record<CompetitionCategory, string> = {
  Award: "bg-gold-100 text-gold-600",
  Challenge: "bg-sky-50 text-sky-700",
  Grant: "bg-emerald-50 text-emerald-700",
  Fellowship: "bg-purple-100 text-purple-800",
};
