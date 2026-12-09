/**
 * All site content lives in this file. Edit here; no component changes needed.
 *
 * `draft: true` shows a "Draft" banner, lists what each project still needs,
 * and tells search engines not to index the site. Set it to false to publish.
 *
 * Empty strings and empty arrays are hidden on the page, so leave a field
 * blank rather than guessing.
 */

export type Status = "Live" | "In development" | "Product work";

export type Project = {
  slug: string;
  name: string;
  /** One line a non-technical reader understands. */
  summary: string;
  role: string;
  year: string;
  status: Status;
  stack: string[];
  /** The business problem, in plain English. */
  problem: string;
  /** What was built and the decisions behind it. */
  work: string[];
  /** Results: shipped, in use, numbers. Leave empty until confirmed. */
  outcome: string[];
  links: { label: string; href: string }[];
  /** Shown only while the site is in draft. */
  missing: string[];
};

export const site = {
  draft: true,
  name: "Spencer Goldberg",
  title: "Full-stack engineer and tech lead",
  location: "Boca Raton, Florida",
  url: "https://spencergoldberg.com",
  statement: "I build the product and lead the team that ships it.",
  intro:
    "Full-stack engineer and tech lead in South Florida. I work across Node.js, React and Next.js, PostgreSQL and native iOS, and I run delivery for client products through DevConex, the software studio I founded.",
  /** Contact address shown in the footer. Left blank until you choose one. */
  email: "",
  github: "https://github.com/spencergoldberg1",
  linkedin: "",
  /** Put the file in /public and set this to "/resume.pdf". */
  resume: "",
};

export const projects: Project[] = [
  {
    slug: "ticket-marketplace",
    name: "Event ticket marketplace",
    summary: "Mobile marketplace for iOS and Android",
    role: "Technical lead",
    year: "2026",
    status: "In development",
    stack: ["Stripe", "Third-party ticket inventory API", "AWS", "Google Cloud"],
    problem:
      "A ticketing business needed its own mobile marketplace where customers find events near them, pay, and receive tickets, without the business ever buying inventory for an order that was not paid.",
    work: [
      "Customers browse a curated list of events, filter by category and distance, check out with Stripe, and receive their tickets in the app.",
      "Payment comes first. A Stripe webhook confirms the charge, and only then does the backend purchase the tickets from the inventory provider and deliver them to the customer.",
      "Pricing, fees, markups and quantities are all calculated on the backend, so the app never decides what an order costs.",
      "Tickets arrive in different formats and not always instantly, so the app notifies the customer when theirs are ready.",
      "Wrote the technical documentation that maps each API endpoint and data field to a delivery milestone and a design screen, so the development team builds against one source.",
    ],
    outcome: [],
    links: [],
    missing: [
      "Whether the client can be named publicly",
      "Mobile framework and backend stack",
      "Screenshots from the design file",
      "Current milestone and launch date",
    ],
  },
  {
    slug: "home-watch-website",
    name: "Home watch company website",
    summary: "Marketing site for a Palm Beach County service business",
    role: "Design and development lead",
    year: "2026",
    status: "Live",
    stack: ["Next.js", "Vercel", "Figma"],
    problem:
      "A home watch and concierge company serving seasonal residents needed a site that explains the service clearly and reads as trustworthy to owners who are away from their property.",
    work: [
      "Designed every page for desktop, tablet and phone before any code was written, and built only after the client signed off.",
      "Built the site in Next.js and deployed it on Vercel.",
      "Kept a single numbered change log of client feedback, so each revision was traceable to a request.",
    ],
    outcome: [],
    links: [],
    missing: [
      "Whether the client can be named and the live site linked",
      "Screenshots",
      "Any result the client has shared (inquiries, traffic)",
    ],
  },
  {
    slug: "devconex",
    name: "DevConex",
    summary: "Studio website with its own content admin",
    role: "Founder and lead engineer",
    year: "2026",
    status: "Live",
    stack: ["Next.js", "Vercel", "GitHub Actions", "Figma"],
    problem:
      "The studio needed a fast, search-friendly site whose projects and articles can be updated without a developer.",
    work: [
      "One repository holds two applications: the public site and a separate admin for managing content.",
      "Each application deploys to its own Vercel project from a GitHub Actions workflow.",
      "Designed from scratch in Figma, with a shared component page the build follows.",
    ],
    outcome: [],
    links: [{ label: "devconex.com", href: "https://devconex.com" }],
    missing: ["Screenshots", "Database and CMS details"],
  },
  {
    slug: "web3-enabler",
    name: "Web3 Enabler",
    summary: "Blockchain payments and data inside Salesforce",
    role: "Lead developer",
    year: "2024 to 2026",
    status: "Product work",
    stack: ["Node.js", "Salesforce", "Apex", "Lightning Web Components"],
    problem:
      "Companies that run on Salesforce wanted blockchain transactions to appear and be actioned in the system their teams already use.",
    work: [
      "Led development of the Node.js backend that carries the blockchain integrations.",
      "Built the Lightning Web Components that present those integrations natively inside Salesforce.",
    ],
    outcome: [],
    links: [],
    missing: [
      "Specific features you owned",
      "Scale: customers, transaction volume, chains supported",
      "Public listing or product link",
    ],
  },
];

export const experience = [
  {
    company: "DevConex Tech Solutions",
    role: "Founder and lead engineer",
    dates: "",
    place: "Boca Raton, FL",
    note: "Custom web, mobile and AI software for small and mid-sized businesses. I scope, architect and build, and direct a small delivery team.",
  },
  {
    company: "Web3 Enabler",
    role: "Lead developer",
    dates: "2024 to 2026",
    place: "",
    note: "Salesforce-native blockchain software. Primarily the Node.js backend, with Lightning Web Components on the front end.",
  },
  {
    company: "Cocobolo",
    role: "Software engineer",
    dates: "",
    place: "",
    note: "Started on the iOS app, then moved into the Node.js backend, including the Stripe tipping flow.",
  },
];

export const education = {
  school: "Florida Atlantic University",
  degree: "B.S. Data Science and Analytics, minor in Artificial Intelligence",
  honors: "Summa cum laude",
};

export const practice = [
  {
    title: "Flow before pixels",
    body: "Every project starts with the full user flow and wireframes. Design begins only after the client signs off on them.",
  },
  {
    title: "Design before code",
    body: "Every screen is designed before development starts, so the team builds against something agreed, not something assumed.",
  },
  {
    title: "One source for the team",
    body: "I write the specification that ties each endpoint and data field to a screen and a milestone, and code goes through standards and quality checks before it ships.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
