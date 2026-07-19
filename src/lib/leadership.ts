export type LeaderTier = 1 | 2 | 3 | 4 | 5;

export interface Leader {
  id: string;
  name: string;
  role: string;
  tier: LeaderTier;
  image?: string;
  badge?: string;
  details?: { icon: "domain" | "phone"; text: string }[];
  href: string;
}

export const leadership: Leader[] = [
  {
    id: "rm",
    name: "Shri Rajnath Singh",
    role: "Raksha Mantri",
    tier: 1,
    badge: "Union Cabinet",
    image: "/images/rs_org_tree.jpg",
    href: "#",
  },
  {
    id: "rrm",
    name: "Shri Sanjay Seth",
    role: "Raksha Rajya Mantri",
    tier: 2,
    image: "/images/sanjay_seth.jpg",
    href: "#",
  },
  {
    id: "sdp",
    name: "Shri Sanjeev Kumar, IAS",
    role: "Secretary (DP)",
    tier: 3,
    details: [
      { icon: "domain", text: "Room No. 25098-101, Kartavya Bhawan-2" },
      { icon: "phone", text: "24015505, 24015506" },
    ],
    href: "#",
  },
  {
    id: "asdp",
    name: "Shri Dinesh Mahur",
    role: "AS (DP) & CVO",
    tier: 4,
    href: "#",
  },
  {
    id: "pac",
    name: "Shri Singh Veer Pratap",
    role: "Principal Adviser (Cost)",
    tier: 4,
    href: "#",
  },
  {
    id: "jsls",
    name: "Dr. Garima Bhagat",
    role: "JS (LS)",
    tier: 5,
    href: "#",
  },
  {
    id: "jsns",
    name: "Shri Vijay N. Zade",
    role: "JS (NS)",
    tier: 5,
    href: "#",
  },
  {
    id: "jsaero",
    name: "Ms. Manisha Chandra",
    role: "JS (Aerospace)",
    tier: 5,
    href: "#",
  },
  {
    id: "jspc",
    name: "Ms. Meera Mohanty",
    role: "JS (P & C)",
    tier: 5,
    href: "#",
  },
  {
    id: "jsdip",
    name: "Shri Prakash Rajpurohit",
    role: "JS (DIP)",
    tier: 5,
    href: "#",
  },
];

export const tiersInOrder: LeaderTier[] = [1, 2, 3, 4, 5];
