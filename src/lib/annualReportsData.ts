export interface AnnualReport {
  id: string;
  year: string;
  title: string;
  published: string;
  languages: string;
  size: string;
}

export const annualReports: AnnualReport[] = [
  {
    id: "2025-26",
    year: "2025-26",
    title: "DDP Annual Report 2025-26",
    published: "Published: 15 Jan 2026",
    languages: "ENG / HIN",
    size: "4.2 MB",
  },
  {
    id: "2024-25",
    year: "2024-25",
    title: "DDP Annual Report 2024-25",
    published: "Published: 10 Jan 2025",
    languages: "ENG / HIN",
    size: "3.8 MB",
  },
  {
    id: "2023-24",
    year: "2023-24",
    title: "DDP Annual Report 2023-24",
    published: "Published: 12 Jan 2024",
    languages: "ENG",
    size: "5.1 MB",
  },
  {
    id: "2022-23",
    year: "2022-23",
    title: "Strategic Modernization Report 2022-23",
    published: "Published: 05 Feb 2023",
    languages: "ENG / HIN",
    size: "4.5 MB",
  },
  {
    id: "2021-22",
    year: "2021-22",
    title: "Indigenization Outcomes 2021-22",
    published: "Published: 22 Jan 2022",
    languages: "ENG",
    size: "3.1 MB",
  },
];
