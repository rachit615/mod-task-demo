export interface Notice {
  id: string;
  date: string;
  ref: string;
  subject: string;
  summary: string;
  authority: string;
  authorityStyle: string;
  fileSize: string;
}

export const notices: Notice[] = [
  {
    id: "dpp-amendment",
    date: "24 Oct 2026",
    ref: "Ref: DDP/2026/089",
    subject: "Amendment to Defence Procurement Policy (DPP) 2026",
    summary:
      "Updates regarding indigenous content requirements for Tier-1 defence manufacturers and streamlined vendor registration protocols.",
    authority: "General Directorate",
    authorityStyle: "bg-navy-050 text-navy-800",
    fileSize: "PDF (1.2MB)",
  },
  {
    id: "security-clearance",
    date: "18 Oct 2026",
    ref: "Ref: CIR/IND/552",
    subject: "Security Clearance Protocols for Private Sector Participation",
    summary:
      "Guidelines for background verification and security audits for non-government entities participating in missile sub-system development.",
    authority: "Security Division",
    authorityStyle: "bg-red-50 text-red-700",
    fileSize: "PDF (850KB)",
  },
  {
    id: "public-hearing",
    date: "12 Oct 2026",
    ref: "Ref: NOT/ADM/201",
    subject:
      "Notice of Public Hearing: Environmental Impact Defence Industrial Corridors",
    summary:
      "Stakeholder consultation notice for the upcoming expansion of the Southern Defence Industrial Corridor zones.",
    authority: "Planning Comm.",
    authorityStyle: "bg-gold-100 text-gold-600",
    fileSize: "PDF (2.4MB)",
  },
  {
    id: "trade-audit",
    date: "05 Oct 2026",
    ref: "Ref: DDP/TRD/012",
    subject: "Annual Trade Compliance Audit Schedule FY 2026-27",
    summary:
      "Mandatory audit dates for all registered defence exporters to ensure compliance with international munitions trade treaties.",
    authority: "Director of Trade",
    authorityStyle: "bg-navy-050 text-navy-800",
    fileSize: "PDF (1.1MB)",
  },
  {
    id: "digital-mandate",
    date: "28 Sep 2026",
    ref: "Ref: EO/EX-44",
    subject: "Executive Order: Digital Transformation Mandate for DPSUs",
    summary:
      "Directive for all Defence Public Sector Undertakings to implement integrated ERP systems for supply chain transparency by Q3.",
    authority: "Ministry HQ",
    authorityStyle: "bg-red-100 text-red-800",
    fileSize: "PDF (3.7MB)",
  },
];

export const noticeTabs = [
  "All Notices",
  "Executive Orders",
  "Industrial Circulars",
  "Public Advisories",
];
