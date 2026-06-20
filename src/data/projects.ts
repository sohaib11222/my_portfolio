import earlybazeCover from "@/assets/earlybaze-148a5cf9.webp";
import terescrowCover from "@/assets/terescrow-9e9c8223.webp";
import gympaddyCover from "@/assets/gympaddy-1d2b5b22.webp";
import colalaCover from "@/assets/colala-mall-7417f273.webp";

export type Project = {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  category: string;
  year: string;
  duration?: string;
  description: string;
  challenge: string;
  solution: string;
  scope: string[];
  stack: string[];
  tags: string[]; // for filtering
  accent?: string; // gradient hue for hero mockup
  cover?: string; // optional case study cover image URL
};

export const projects: Project[] = [
  {
    slug: "earlybaze",
    number: "01",
    title: "Earlybaze",
    tagline: "Crypto exchange platform with mobile trading",
    category: "Fintech · Crypto",
    year: "2024",
    duration: "6+ months",
    description:
      "A modern cryptocurrency trading platform that lets users buy, sell, and swap digital assets through mobile apps with secure transactions and real-time trading.",
    challenge:
      "Needed a regulated-feeling exchange experience on mobile — live rates, wallet flows, and transaction security without sacrificing UX on slow networks.",
    solution:
      "Built a Laravel API with audit-friendly transaction logging, a mobile app for iOS and Android, and an admin dashboard for operations monitoring.",
    scope: ["Crypto exchange · Platform", "iOS & Android · Mobile", "Full product build · Scope"],
    stack: ["Laravel", "Flutter", "MySQL", "REST API", "Mobile"],
    tags: ["Fintech", "Mobile"],
    accent: "from-[oklch(0.78_0.18_180)] to-[oklch(0.55_0.2_260)]",
    cover: earlybazeCover,
  },
  {
    slug: "tercescrow",
    number: "02",
    title: "Tercescrow",
    tagline: "Secure fintech platform for gift cards & crypto",
    category: "Fintech · Marketplace",
    year: "2024",
    duration: "5+ months",
    description:
      "A fintech solution enabling users to trade gift cards, manage crypto assets, and perform secure escrow-backed transactions across web, desktop, and mobile.",
    challenge:
      "Needed a trust layer for peer-to-peer trades — escrow logic, fraud protection, and consistent UX across web, desktop, and mobile.",
    solution:
      "Built a TypeScript/Node.js backend with escrow workflows, an Electron desktop client, and an Android app backed by PostgreSQL.",
    scope: ["Escrow trading · Platform", "Web · Desktop · Mobile", "Full product build · Scope"],
    stack: ["TypeScript", "Node.js", "Electron", "Android", "PostgreSQL"],
    tags: ["Fintech"],
    accent: "from-[oklch(0.75_0.18_30)] to-[oklch(0.55_0.2_330)]",
    cover: terescrowCover,
  },
  {
    slug: "gympaddy",
    number: "03",
    title: "GymPaddy",
    tagline: "Social fitness mobile app",
    category: "Mobile · Health",
    year: "2024",
    duration: "4+ months",
    description:
      "A social fitness app connecting users, trainers, and communities for an engaging workout experience with profiles, activity feeds, and training workflows.",
    challenge:
      "Needed to combine social engagement (feeds, profiles, community) with structured training workflows in a single mobile-first experience.",
    solution:
      "Built a Flutter app backed by Laravel REST APIs and Firebase for real-time activity feeds and notifications.",
    scope: ["Social fitness · App", "iOS & Android · Mobile", "Full product build · Scope"],
    stack: ["Flutter", "Laravel", "Firebase", "REST API", "Mobile"],
    tags: ["Mobile"],
    accent: "from-[oklch(0.78_0.2_140)] to-[oklch(0.6_0.18_200)]",
    cover: gympaddyCover,
  },
  {
    slug: "colala-mall",
    number: "04",
    title: "Colala Mall",
    tagline: "Multi-vendor ecommerce with social features",
    category: "E-Commerce · Marketplace",
    year: "2024",
    duration: "6+ months",
    description:
      "A powerful ecommerce platform combining multi-vendor shopping with built-in social media features — vendors, buyers, and content in one ecosystem.",
    challenge:
      "Needed to merge a multi-vendor marketplace with social-feed style content without slowing down checkout performance.",
    solution:
      "Built a Laravel backend with vendor management and a React storefront, optimized for fast browsing and checkout at scale.",
    scope: ["Multi-vendor · Marketplace", "Web", "Full product build · Scope"],
    stack: ["Laravel", "React", "MySQL", "REST API", "E-Commerce"],
    tags: ["E-Commerce"],
    accent: "from-[oklch(0.78_0.18_50)] to-[oklch(0.55_0.2_290)]",
    cover: colalaCover,
  },
  {
    slug: "billspro",
    number: "05",
    title: "BillsPro",
    tagline: "Billing and subscription management backend",
    category: "SaaS",
    year: "2025",
    duration: "3+ months",
    description:
      "Laravel backend for billing workflows — subscription logic, invoicing, and API layer for client-facing applications.",
    challenge:
      "Client-facing apps needed a reliable billing engine — recurring subscriptions, invoicing, and an API other teams could build on top of.",
    solution:
      "Built a dedicated Laravel billing service with subscription logic, automated invoicing, and a documented REST API layer.",
    scope: ["Billing engine · Backend", "API layer", "Backend build · Scope"],
    stack: ["Laravel", "PHP", "MySQL", "REST API"],
    tags: ["SaaS"],
    accent: "from-[oklch(0.78_0.16_210)] to-[oklch(0.55_0.22_280)]",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
