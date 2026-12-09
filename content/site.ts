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
import me from "@/public/me.jpg";
import tpCover from "@/public/work/tp-cover.webp";
import tp2 from "@/public/work/tp-2.webp";
import w3eCover from "@/public/work/w3e-cover.webp";
import w3eBridge from "@/public/work/w3e-bridge.webp";
import w3eTransaction from "@/public/work/w3e-transaction.webp";
import w3ePaylink from "@/public/work/w3e-paylink.webp";
import w3eRequest from "@/public/work/w3e-request.webp";
import w3eInbound from "@/public/work/w3e-inbound.webp";
import w3eTokens from "@/public/work/w3e-tokens.webp";
import w3eConnect from "@/public/work/w3e-connect.webp";
import w3eBtc from "@/public/work/w3e-btc.webp";
import w3eHoldings from "@/public/work/w3e-holdings.webp";
import esCover from "@/public/work/es-cover.webp";
import esDashboard from "@/public/work/es-dashboard.webp";
import esMatch from "@/public/work/es-match.webp";
import esMatching from "@/public/work/es-matching.webp";
import esAssistant from "@/public/work/es-assistant.webp";
import esPlans from "@/public/work/es-plans.webp";
import esHow1 from "@/public/work/es-how-1.webp";
import esHow2 from "@/public/work/es-how-2.webp";
import esHow3 from "@/public/work/es-how-3.webp";
import esHow4 from "@/public/work/es-how-4.webp";
import htCover from "@/public/work/ht-cover.webp";
import htTickets from "@/public/work/ht-tickets.webp";
import htChat from "@/public/work/ht-chat.webp";
import htSchedule from "@/public/work/ht-schedule.webp";
import htSetup from "@/public/work/ht-setup.webp";

/** position: optional CSS object-position, for images whose subject is off-centre. */
export type Shot = { src: StaticImageData; alt: string; position?: string };

export type Project = {
  slug: string;
  name: string;
  client: string;
  /** One line a non-technical reader understands. */
  summary: string;
  role: string;
  platform: string;
  stack: string[];
  /** Optional until images are supplied; the page shows a text tile instead. */
  cover?: Shot;
  gallery: Shot[];
  /** The business problem, in plain English. */
  problem: string;
  /** What was built and the decisions behind it. */
  work: string[];
  /** Results: shipped, in use, numbers. Leave empty until confirmed. */
  outcome: string;
  links: { label: string; href: string }[];
  /** The team the project was built with, if any. */
  team?: string;
  /** Optional small link, for example a team profile on the client's site. */
  profile?: { label: string; href: string };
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
  linkedin: "https://www.linkedin.com/in/spencermgoldberg/",
  /** Headshot shown in the home intro. Import it at the top of this file; leave undefined to hide. */
  photo: { src: me, alt: "Portrait of Spencer Goldberg" } as Shot | undefined,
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
    links: [
      { label: "Visit perfecti.com", href: "https://perfecti.com" },
      { label: "Perfecti Guest on the App Store", href: "https://apps.apple.com/us/app/perfecti-guest/id6462482435" },
      { label: "Perfecti Server on the App Store", href: "https://apps.apple.com/us/app/perfecti-server/id6466302265" },
    ],
    team: "DevConex",
    profile: { label: "More on this project at devconex.com", href: "https://devconex.com/projects/perfecti" },
  },
  {
    slug: "jb-home-watch",
    name: "JB Home Watch",
    client: "JB Home Watch and Concierge",
    summary: "Brand, design system and website for a Palm Beach County home watch company",
    role: "Design and development lead",
    platform: "Web",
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
    links: [{ label: "Visit jbhomewatch.com", href: "https://jbhomewatch.com" }],
    team: "DevConex",
    profile: { label: "More on this project at devconex.com", href: "https://devconex.com/projects/jb-home-watch" },
  },
  {
    slug: "web3-enabler",
    name: "Web3 Enabler",
    client: "Web3 Enabler, Inc.",
    summary: "A suite of Salesforce add-ons for stablecoin payments and digital asset wallets",
    role: "Lead developer, 2024 to 2026",
    platform: "Salesforce",
    stack: ["Node.js", "Lightning Web Components", "Apex", "Salesforce Flow"],
    cover: {
      src: w3eCover,
      alt: "Native Web3 Wallets: a Salesforce wallet showing a 500 USDC balance, used to on-ramp and manage stablecoins in Salesforce",
      position: "30% 50%",
    },
    gallery: [
      { src: w3ePaylink, alt: "Web3 Enabler payment page where a customer picks an asset and pays a 10 BTC request" },
      { src: w3eRequest, alt: "New Web3 Payment form in Salesforce with the requested amount, asset token and authorized company wallets" },
      { src: w3eInbound, alt: "Inbound Ethereum transaction record in Salesforce with its hash, block, addresses and amounts" },
      { src: w3eTransaction, alt: "Outbound USDC transaction record in the Web3 Enabler Salesforce app, pending approval" },
      { src: w3eBridge, alt: "Salesforce screen for creating Bridge liquidation addresses, with EURC, PYUSD and USDC selected on Solana and ACH as the payment method" },
      { src: w3eTokens, alt: "Asset Tokens list in Salesforce with 22 tokens and their conversion rates" },
      { src: w3eConnect, alt: "Digital Asset Wallet screen for connecting an Ethereum or Base wallet, or entering its address" },
      { src: w3eBtc, alt: "Bitcoin org wallet record with its master public key, derived addresses and an inbound transaction" },
      { src: w3eHoldings, alt: "Financial Services Cloud account showing a client's digital asset holdings with quantity, price and market value" },
    ],
    problem:
      "Web3 Enabler makes Salesforce apps for blockchain payments and digital assets, sold on the Salesforce AppExchange. The core app lets a business send a customer a link or QR code to pay in stablecoins or crypto, then tracks each payment in Salesforce. A companion wallet app lets financial advisors see a client's digital asset holdings next to their traditional investments.",
    work: [
      "Worked across the suite: Blockchain Payments, its Sales Cloud and Commerce Cloud versions, the Digital Asset Wallet for Financial Services Cloud, and the XRP and Cardano wallets.",
      "Led development of the Node.js backend behind the apps.",
      "Built the Lightning Web Components that bring payments and wallet data into Salesforce.",
      "Built the Salesforce side in Apex, including the data model and Flow.",
      "Built the payment link and QR code flow, and tracked each payment against its Salesforce records.",
      "Integrated Bridge (Stripe Crypto) to convert incoming crypto to US dollars and deposit it in a bank account.",
      "Added gasless transactions on BASE and Solana.",
      "Connected client wallets to the Digital Asset Wallet through WalletConnect, xPub and read-only exchange accounts.",
    ],
    outcome: "The apps are published on the Salesforce AppExchange.",
    links: [
      { label: "Visit web3enabler.com", href: "https://web3enabler.com" },
      {
        label: "View on the Salesforce AppExchange",
        href: "https://appexchange.salesforce.com/appxListingDetail?listingId=ee4c011b-7a5b-4a50-91fb-f28049390858",
      },
    ],
    profile: { label: "My profile on web3enabler.com", href: "https://web3enabler.com/team/spencer-goldberg/" },
  },
  {
    slug: "ticketplayground",
    name: "TicketPlayground",
    client: "TicketPlayground",
    summary: "An iOS and Android app for finding and buying event tickets, and matching with people to go together",
    role: "Technical lead",
    platform: "iOS and Android",
    stack: [],
    team: "DevConex",
    cover: {
      src: tpCover,
      alt: "Three TicketPlayground screens: event details with ticket booking, the home feed of nearby events, and a booking confirmation with a QR ticket",
    },
    gallery: [
      {
        src: tp2,
        alt: "TicketPlayground screens: browsing events to explore, matching partners nearby, and a chat planning to go to a show together",
      },
    ],
    problem:
      "TicketPlayground brings exploring events and buying tickets together with finding people to go with. You can browse what is on near you, book tickets in the app, and match with others heading to the same event, so nobody has to go solo. It is one app for both iPhone and Android, coming soon.",
    work: [
      "Led the technical side of the project as part of the DevConex team.",
      "Owned the cloud setup and the backend integrations the app runs on.",
      "Handled deployments and prepared the App Store and Google Play releases for one cross-platform app.",
    ],
    outcome: "Coming soon on iOS and Android.",
    links: [{ label: "Visit ticketplayground.com", href: "https://ticketplayground.com" }],
  },
  {
    slug: "ecomscope",
    name: "Ecomscope",
    client: "Ecomscope",
    summary: "A subscription platform that uses machine learning to match products across online retailers and spot Amazon resale opportunities",
    role: "Founder and lead engineer",
    platform: "Web",
    stack: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Python", "PyTorch", "AWS S3"],
    cover: {
      src: esCover,
      alt: "Ecomscope on a laptop and a phone: the product opportunities dashboard with Ecomscope Scores, and the AI assistant recommending products",
    },
    gallery: [
      {
        src: esDashboard,
        alt: "Ecomscope dashboard listing matched products with the Ecomscope Score out of 10, profit, Amazon price and best retailer offer, with the AI assistant open",
      },
      {
        src: esMatch,
        alt: "Match detail for a water bottle: the Amazon listing next to the Walmart offer, a 97% match, the signals behind it and the profit breakdown",
      },
      {
        src: esMatching,
        alt: "The same bottle from Amazon and Walmart with detection boxes, color palettes and matching title words, scored as a 97% match",
      },
      {
        src: esAssistant,
        alt: "Ecomscope AI assistant answering a question about kitchen products with three ranked product cards",
      },
      {
        src: esPlans,
        alt: "Ecomscope plans page with the 5-day free trial and the Scout subscription",
      },
      {
        src: esHow1,
        alt: "How Ecomscope works, step 1: collect listings from Amazon and retailers and pair them up",
      },
      {
        src: esHow2,
        alt: "How Ecomscope works, step 2: compare seven signals across text, meaning, image, color, brand and price",
      },
      {
        src: esHow3,
        alt: "How Ecomscope works, step 3: a calibrated random forest turns the signals into a match probability, with a retraining loop",
      },
      {
        src: esHow4,
        alt: "How Ecomscope works, step 4: profit after fees becomes an Ecomscope Score out of 10 and a ranked list",
      },
    ],
    problem:
      "Finding products to resell on Amazon means checking the same item across many online stores to see where it is cheaper. Ecomscope did that matching automatically. It compared product images and text across retailers, found the listings that were the same item, and showed subscribers where the price gap made a resale worthwhile.",
    work: [
      "Built the full customer-facing application: sign-up, user profiles, the customer dashboard and settings.",
      "Built the Stripe subscription model, including plans, checkout, upgrades and billing webhooks.",
      "Built the backend API and the PostgreSQL database behind the dashboard.",
      "Built the scrapers that collected product data from online retailers, and assembled the training data.",
      "Trained the image and text matching models on dedicated hardware and took them to production, with trained models stored on AWS S3.",
      "Deployed the web app on Firebase Hosting, the API and database on Heroku, and the matching model as its own service.",
    ],
    outcome: "Deployed to production. The platform is no longer running.",
    links: [],
  },
  {
    slug: "holotask",
    name: "HoloTask",
    client: "HoloTask",
    summary: "An iOS project management app that puts a team's projects, tickets, chat and meetings in one workspace",
    role: "Founder and lead engineer",
    platform: "iOS",
    stack: ["SwiftUI", "Swift", "Firebase", "Cloud Functions", "Node.js"],
    cover: {
      src: htCover,
      alt: "HoloTask on three iPhones: the workspace home, a project's ticket list and the Tasks and Meets timeline",
    },
    gallery: [
      {
        src: htSetup,
        alt: "HoloTask new project form with a photo, name, description, client and members, next to the workspace setup step for inviting the team",
      },
      {
        src: htTickets,
        alt: "HoloTask project screen with tickets filtered by status, next to a ticket with its assignee, due date and subtasks",
      },
      {
        src: htChat,
        alt: "HoloTask messages with team channels and direct messages, next to a channel with a photo, a thread and a shared file",
      },
      {
        src: htSchedule,
        alt: "HoloTask Tasks and Meets timeline with tickets and meetings for the day, next to the workspace home",
      },
    ],
    problem:
      "Small teams often split their work across a task tracker, a chat app and a calendar. HoloTask put them in one iOS app. A team shares a workspace, organizes work into projects and tickets, talks in channels and direct messages, and schedules meetings next to the work they are about.",
    work: [
      "Designed and built the iOS app in SwiftUI: workspaces, projects, and tickets with subtasks, attachments, assignees, due dates and To Do, In Progress and Done statuses.",
      "Built team chat with channels, direct messages and threads, including photo and file attachments.",
      "Built meeting scheduling and a calendar feed, so a person's tickets and meetings show up in their own calendar app.",
      "Built the Firebase backend: sign-in with Apple, Google and email, Firestore, Storage, Cloud Functions and push notifications.",
      "Built workspace invites by secure link, email and phone contacts, with membership changes handled only on the server.",
      "Wrote membership-based security rules with automated tests, and set up local development on the Firebase emulators with demo data.",
    ],
    outcome: "Released on the App Store. The app is no longer available.",
    links: [],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
