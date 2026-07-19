export interface Vacancy {
  id: string;
  postName: string;
  postCode: string;
  department: string;
  location: string;
  closingDate: string;
  urgent?: boolean;
}

export const vacancies: Vacancy[] = [
  {
    id: "eng-01",
    postName: "Senior Engineer (Aerospace)",
    postCode: "DDP-2024-ENG-01",
    department: "Engineering Division",
    location: "Bangalore",
    closingDate: "25 Oct 2026",
    urgent: true,
  },
  {
    id: "pm-04",
    postName: "Project Manager (Missile Systems)",
    postCode: "DDP-2024-PM-04",
    department: "Strategic Programs",
    location: "Hyderabad",
    closingDate: "02 Nov 2026",
  },
  {
    id: "rsd-09",
    postName: "Research Scientist (Materials)",
    postCode: "DDP-2024-RSD-09",
    department: "Research & Development",
    location: "Pune",
    closingDate: "15 Nov 2026",
  },
  {
    id: "it-12",
    postName: "Cyber Security Specialist",
    postCode: "DDP-2024-IT-12",
    department: "Information Technology",
    location: "New Delhi",
    closingDate: "30 Oct 2026",
    urgent: true,
  },
  {
    id: "ops-22",
    postName: "Technical Assistant",
    postCode: "DDP-2024-OPS-22",
    department: "Production Operations",
    location: "Lucknow",
    closingDate: "05 Dec 2026",
  },
];

export const departmentFilters = [
  "All Departments",
  "Engineering",
  "Research & Development",
  "Management",
  "Operations",
];

export const locationFilters = [
  "All Locations",
  "New Delhi",
  "Bangalore",
  "Hyderabad",
  "Pune",
];

export interface Benefit {
  title: string;
  description: string;
  icon: "shield" | "flask" | "users";
}

export const benefits: Benefit[] = [
  {
    title: "National Security",
    description:
      "Be part of the mission that safeguards India's borders and strengthens global defence posture.",
    icon: "shield",
  },
  {
    title: "Innovation",
    description:
      "Work with futuristic technologies in aerospace, metallurgy, and cyber-defence systems.",
    icon: "flask",
  },
  {
    title: "Professional Growth",
    description:
      "Structured career paths, continuous learning, and mentorship from industry veterans.",
    icon: "users",
  },
];
