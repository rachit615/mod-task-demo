export type OrgCategory = "attached-office" | "dpsu" | "institute";

export type OrgBadgeVariant = "blue" | "gold" | "green" | "red";

export interface Organisation {
  id: string;
  name: string;
  badgeLabel: string;
  badgeVariant: OrgBadgeVariant;
  category: OrgCategory;
  description: string;
  href: string;
}

export const orgCategoryTabs: { label: string; value: "all" | OrgCategory }[] =
  [
    { label: "All Entities", value: "all" },
    { label: "Attached Offices", value: "attached-office" },
    { label: "DPSUs", value: "dpsu" },
    { label: "Institutes & Others", value: "institute" },
  ];

export const organisations: Organisation[] = [
  {
    id: "dgqa",
    name: "DGQA",
    badgeLabel: "Attached Office",
    badgeVariant: "blue",
    category: "attached-office",
    description:
      "Directorate General of Quality Assurance (DGQA) provides quality assurance cover for the entire range of defence stores procured and produced in India.",
    href: "#",
  },
  {
    id: "dgaqa",
    name: "DGAQA",
    badgeLabel: "Attached Office",
    badgeVariant: "blue",
    category: "attached-office",
    description:
      "Directorate General of Aeronautical Quality Assurance certifies the airworthiness of aircraft, airborne stores and related systems produced in India.",
    href: "#",
  },
  {
    id: "hal",
    name: "HAL",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Hindustan Aeronautics Limited (HAL) is one of the largest aerospace and defence manufacturers in Asia, producing aircraft, helicopters and avionics.",
    href: "#",
  },
  {
    id: "bdl",
    name: "BDL",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Bharat Dynamics Limited (BDL) is a manufacturing base for guided missiles and allied defence equipment for the Indian Armed Forces.",
    href: "#",
  },
  {
    id: "bel",
    name: "BEL",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Bharat Electronics Limited (BEL) produces advanced electronic equipment for ground, airborne and naval defence applications.",
    href: "#",
  },
  {
    id: "midhani",
    name: "MIDHANI",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Mishra Dhatu Nigam Limited (MIDHANI) specialises in the production of superalloys, titanium alloys and special steels for strategic sectors.",
    href: "#",
  },
  {
    id: "mdl",
    name: "MDL",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Mazagon Dock Shipbuilders Limited (MDL) builds warships and submarines for the Indian Navy, including destroyers and frigates.",
    href: "#",
  },
  {
    id: "grse",
    name: "GRSE",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Garden Reach Shipbuilders & Engineers (GRSE) designs and builds warships, corvettes and fast patrol vessels for the Indian Navy and Coast Guard.",
    href: "#",
  },
  {
    id: "mil",
    name: "MIL",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "Munitions India Limited (MIL) manufactures ammunition, explosives and propellants for the Armed Forces, carved out of the former Ordnance Factory Board.",
    href: "#",
  },
  {
    id: "beml",
    name: "BEML",
    badgeLabel: "DPSU",
    badgeVariant: "gold",
    category: "dpsu",
    description:
      "BEML Limited manufactures defence mobility platforms, high-mobility vehicles and specialist equipment for the Armed Forces.",
    href: "#",
  },
  {
    id: "nirdesh",
    name: "NIRDESH",
    badgeLabel: "Autonomous Institute",
    badgeVariant: "green",
    category: "institute",
    description:
      "National Institute for Research and Development in Defence Shipbuilding (NIRDESH) aims to build indigenous R&D capacity for naval shipbuilding.",
    href: "#",
  },
  {
    id: "dic",
    name: "DIC",
    badgeLabel: "Directorate/Cell",
    badgeVariant: "red",
    category: "institute",
    description:
      "Defence Industries Corporatisation Cell coordinated the restructuring of the Ordnance Factory Board into seven new Defence Public Sector Undertakings.",
    href: "#",
  },
  {
    id: "idex",
    name: "iDEX",
    badgeLabel: "Directorate/Cell",
    badgeVariant: "red",
    category: "institute",
    description:
      "Innovations for Defence Excellence (iDEX) engages start-ups, MSMEs and innovators to co-create technology solutions for the Armed Forces.",
    href: "#",
  },
  {
    id: "dpiit-cell",
    name: "DIT Cell",
    badgeLabel: "Directorate/Cell",
    badgeVariant: "red",
    category: "institute",
    description:
      "Department Information Technology Cell manages digital infrastructure, portals and data systems across the Department of Defence Production.",
    href: "#",
  },
];
