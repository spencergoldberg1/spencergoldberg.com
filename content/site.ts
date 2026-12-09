/**
 * All site content lives in this file. Edit here; no component changes needed.
 * Empty strings and empty arrays are hidden on the page, so leave a field
 * blank rather than guessing.
 */
import type { StaticImageData } from "next/image";
import perfectiCover from "@/public/work/perfecti-cover.webp";
import perfecti2 from "@/public/work/perfecti-2.webp";
import jbCover from "@/public/work/jb-cover.webp";
import jbBrand from "@/public/work/jb-brand.webp";
import jbServices from "@/public/work/jb-services.webp";
import jbMobile from "@/public/work/jb-mobile.webp";
import jbMemberships from "@/public/work/jb-memberships.webp";

export type Shot = { src: StaticImageData; alt: string };

export type Project = {
  slug: string;
  name: string;
  client: string;
  /** One line a non-technical reader understands. */
  summary: string;
  role: string;
  platform: string;
  status: string;
  stack: string[];
  cover: Shot;
  gallery: Shot[];
  /** The business problem, in plain English. */
  problem: string;
  /** What was built and the decisions behind it. */
  work: string[];
  /** Results: shipped, in use, numbers. Leave empty until confirmed. */
  outcome: string;
  links: { label: string; href: string }[];
};

export const site = {
  name: "Spencer Goldberg",
  title: "Full-stack engineer and tech lead",
  location: "Boca Raton, Florida",
  url: "https://spencergoldberg.com",
  statement: "I build the product and lead the team that ships it.",
  intro:
    "Full-stack engineer and tech lead in South Florida. I design, build and ship mobile apps, web platforms and the backends behind them.",
  /** Contact address shown in the footer. Left blank until you choose one. */
  email: "",
  github: "https://github.com/spencergoldberg1",
  linkedin: "",
  /** Put the file in /public and set this to "/resume.pdf". */
  resume: "",
};

export const projects: Project[] = [
  {
    slug: "perfecti",
    name: "Perfecti",
    client: "Cocobolo Group",
    summary: "Guest and server apps that connect the table to the person serving it",
    role: "iOS and backend engineer",
    platform: "iOS",
    status: "Live on the App Store",
    stack: ["Swift", "Node.js", "Firebase", "Stripe"],
    cover: {
      src: perfectiCover,
      alt: "Three iPhone screens from the Perfecti guest app: a table of diners, a service and check control, and table setup",
    },
    gallery: [
      {
        src: perfecti2,
        alt: "Perfecti guest app screens showing resources, connecting with a server, and the service and check control",
      },
    ],
    problem:
      "A server rarely knows a guest's preferences, allergies or occasion before reaching the table, and tips still run through the restaurant's card processor. Cocobolo Group wanted a pair of apps that fix both in any restaurant, with nothing to install on the point-of-sale system.",
    work: [
      "Two native iOS apps written in Swift, one for guests and one for servers.",
      "Guests keep a dining profile with preferences and allergies, and the server sees it before arriving at the table.",
      "Guests ask for service or the check from the app, and the server is notified in real time.",
      "Tips go through Stripe straight to the server's bank account. I built this flow on the Node.js backend after starting on the iOS app.",
      "Each restaurant can turn tipping on or off to match its own policy.",
    ],
    outcome: "Both apps are live on the App Store as free downloads.",
    links: [{ label: "perfecti.com", href: "https://perfecti.com" }],
  },
  {
    slug: "jb-home-watch",
    name: "JB Home Watch",
    client: "JB Home Watch and Concierge",
    summary: "Brand, design system and website for a Palm Beach County home watch company",
    role: "Design and development lead",
    platform: "Web",
    status: "Live",
    stack: ["Next.js", "Vercel", "Figma"],
    cover: {
      src: jbCover,
      alt: "The JB Home Watch website on a laptop and a phone, showing the home page headline over palm trees and a tiled roof",
    },
    gallery: [
      { src: jbBrand, alt: "JB Home brand sheet with the green and gold palette, logo, buttons and two typefaces" },
      { src: jbServices, alt: "Services section of the site on a tablet with four photographed service cards" },
      { src: jbMobile, alt: "Three phone screens showing packages, services and the consultation process" },
      { src: jbMemberships, alt: "Membership section comparing the Essential and Premier home watch packages" },
    ],
    problem:
      "Home watch is a trust business, and most providers' sites look alike. JB needed a site that feels personal and premium while still carrying a lot of detail: a 25-point inspection checklist, two membership tiers, a concierge menu and nine service communities.",
    work: [
      "Built the brand first: a green and gold palette, two typefaces and a component system in Figma.",
      "Designed every page for desktop, tablet and phone before any code was written, and built only after the client signed off.",
      "Laid the two memberships side by side so an owner can compare visit frequency, reporting and response time at a glance.",
      "Developed the site in Next.js and deployed it on Vercel.",
      "Tracked every round of client feedback in one numbered change log, so each revision traces back to a request.",
    ],
    outcome: "Live at jbhomewatch.com.",
    links: [{ label: "jbhomewatch.com", href: "https://jbhomewatch.com" }],
  },
];

/** Work without a public case study yet. */
export const more = [
  {
    name: "Web3 Enabler",
    summary: "Blockchain payments and data inside Salesforce. Led development of the Node.js backend and the Lightning Web Components that surface it.",
    meta: "Lead developer, 2024 to 2026",
    href: "",
  },
  {
    name: "DevConex",
    summary: "Studio website with its own content admin. Two Next.js applications in one repository, each deployed to Vercel from GitHub Actions.",
    meta: "Founder and lead engineer",
    href: "https://devconex.com",
  },
  {
    name: "Event ticket marketplace",
    summary: "iOS and Android marketplace. Stripe confirms payment by webhook before the backend buys inventory, and all pricing is calculated server-side.",
    meta: "Technical lead, in development",
    href: "",
  },
];

export const capabilities = [
  { title: "Mobile", body: "Native iOS in Swift and SwiftUI, App Store release, payments and real-time features." },
  { title: "Web", body: "React and Next.js front ends, admin panels and design systems, deployed on Vercel." },
  { title: "Backend", body: "Node.js and TypeScript APIs, PostgreSQL, Stripe, Firebase, and delivery pipelines on GitHub Actions." },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
