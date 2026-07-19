export type NewsCategory =
  | "Press Release"
  | "Notification"
  | "Innovation"
  | "Report";

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  summary: string;
  category: NewsCategory;
  href: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "avionics",
    date: "15 Mar 2026",
    title: "Strategic Partnership for Next-Gen Avionics Production",
    summary:
      "MOU signed with major aerospace stakeholders for indigenisation of critical sensor suites.",
    category: "Press Release",
    href: "#",
  },
  {
    id: "offset-guidelines",
    date: "28 Feb 2026",
    title:
      "Updated Guidelines for Private Sector Participation in Defence Offset",
    summary:
      "Revised regulatory framework to streamline export-led growth in the SME sector.",
    category: "Notification",
    href: "#",
  },
  {
    id: "ai-challenge",
    date: "12 Jan 2026",
    title: "Innovation Challenge 2026: AI in Battlefield Management",
    summary:
      "Invitation for start-ups to showcase decentralised decision-making algorithms.",
    category: "Innovation",
    href: "#",
  },
  {
    id: "q4-report",
    date: "05 Dec 2025",
    title: "Q4 Industrial Production Capacity Report",
    summary:
      "Annual analysis of public and private sector manufacturing output milestones.",
    category: "Report",
    href: "#",
  },
  {
    id: "clearance-notice",
    date: "22 Nov 2025",
    title: "Security Clearance Procedure Modernization Notice",
    summary:
      "Transitioning to digital-first vetting for defence manufacturing personnel.",
    category: "Notification",
    href: "#",
  },
];

export const newsCategoryStyles: Record<NewsCategory, string> = {
  "Press Release": "bg-sky-100 text-sky-800",
  Notification: "bg-amber-100 text-amber-800",
  Innovation: "bg-emerald-100 text-emerald-800",
  Report: "bg-purple-100 text-purple-800",
};
