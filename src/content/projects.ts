export type Category = "fintech" | "marketplace" | "bookings" | "identity" | "business";
export type Status = "live" | "testing" | "development" | "service" | "source";

export type Project = {
  slug: string;
  name: string;
  /** Short line under the name. */
  tagline: string;
  category: Category;
  status: Status;
  /** Public site or repository, without the scheme. Leave out when there is none; the row then says Private. */
  url?: string;
  /** Featured projects get a full card above the register. Keep it to two. */
  featured?: boolean;
  /** One or two sentences for the card and the register. */
  blurb: string;
  /** Three engineering decisions, one sentence each. */
  decisions: string[];
  /** What I did on it. The first sentence is shown on the featured card. */
  role: string;
  /** The main technologies, one line. */
  stack: string;
};

export const CATEGORIES: { key: Category | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "fintech", label: "Fintech" },
  { key: "identity", label: "Identity" },
  { key: "business", label: "Business apps" },
];

export const CATEGORY_LABEL: Record<Category, string> = {
  fintech: "Fintech",
  marketplace: "Marketplace",
  bookings: "Bookings",
  identity: "Identity",
  business: "Business app",
};

export const STATUS_LABEL: Record<Status, string> = {
  live: "Live",
  testing: "In testing",
  development: "In development",
  service: "Live · shared service",
  source: "Code on GitHub",
};

/** The pill colour for each status. */
export const STATUS_TONE: Record<Status, "live" | "test" | "idle"> = {
  live: "live",
  testing: "test",
  development: "idle",
  service: "live",
  source: "live",
};

/**
 * Switch to true to show each project's status pill and its link, on the featured cards and in the register. It is false for now:
 * the page says what I built, not what is live or where. The `status` and `url` of every project stay in the list below.
 */
export const showStatusAndLinks = false;

/**
 * Adding a project: add an entry here. The featured cards, the register, its filters and its count all read this list.
 * A test fails if a company name appears in this file or in profile.ts.
 */
export const projects: Project[] = [
  {
    slug: "moniqora",
    name: "Moniqora",
    tagline: "Core banking platform",
    category: "fintech",
    status: "live",
    url: "moniqora.kaass.co.uk",
    featured: true,
    blurb: "A multi-tenant banking platform for microfinance banks, lenders, cooperatives and government revenue offices.",
    decisions: [
      "General ledger, interbank transfers with settlement reconciliation, lending, AML screening and regulatory returns.",
      "Every institution's data is scoped to that institution in every query. No report, cache or export crosses that line.",
      "Sensitive actions need a second person, and every transaction posts to the ledger exactly once.",
    ],
    role: "Architect and sole engineer. First built in 2022, rebuilt in 2025–26 as a modular monolith with blue-green deployments.",
    stack: ".NET 10 modular monolith · Vertical Slice Architecture · Next.js · Expo · PostgreSQL / SQL Server · Quartz.NET · Azure Pipelines",
  },
  {
    slug: "rotaro",
    name: "Rotaro",
    tagline: "Savings circles, kept honest",
    category: "fintech",
    status: "testing",
    url: "getrotaro.co.uk",
    featured: true,
    blurb: "A consumer app for rotating savings circles (ajo, esusu, susu, pardner) in the UK and Nigeria. One shared, tamper-evident record of who paid and who was paid. It never holds money.",
    decisions: [
      "Every contribution and payout is an append-only entry carrying a hash of the one before it, so any change would show.",
      "Idempotency keys on every write, signed webhooks, and an outbox with reconciliation so a crash never loses or duplicates an instruction.",
      "Payment providers sit behind ports; which one serves each country is data, switched on with a second person's approval.",
    ],
    role: "I wrote the specifications and reviewed every change. Built agentically with Claude Code from those specs.",
    stack: ".NET 10 · Expo for iOS, Android and web · Next.js · PostgreSQL · Stripe · Azure DevOps CI",
  },
  {
    slug: "authly",
    name: "Authly",
    tagline: "Identity and single sign-on",
    category: "identity",
    status: "service",
    blurb: "The OpenID Connect identity provider behind my products, built on OpenIddict. Each product is a client of Authly, so there is one sign-in and one place to harden.",
    decisions: [
      "Authorization code with PKCE for web and mobile, client credentials for service-to-service calls.",
      "A gateway keeps tokens on the server and hands the browser an opaque session.",
      "Per-tenant sign-in strength, second factor and session length, with every sign-in audited.",
    ],
    role: "Designed and built. Gives single sign-on across my products.",
    stack: ".NET · ASP.NET Identity · OpenIddict · YARP gateway · SQL Server / PostgreSQL",
  },
  {
    slug: "invoicepro",
    name: "InvoicePro",
    tagline: "Multi-tenant invoicing",
    category: "business",
    status: "development",
    blurb: "A software-as-a-service invoicing platform where each business has its own separated workspace, with card payments and PDF and Excel output.",
    decisions: [
      "Tenant separation through Finbuckle, applied at the data layer.",
      "Invoices rendered to PDF with QuestPDF and exported to Excel with ClosedXML.",
      "All six planned build phases are complete.",
    ],
    role: "Designed and built.",
    stack: "Blazor Server · Finbuckle · OpenIddict · Stripe · QuestPDF · ClosedXML",
  },
  {
    slug: "casedesk",
    name: "CaseDesk",
    tagline: "Case management on Dynamics 365",
    category: "business",
    status: "source",
    url: "github.com/barshef/CustomerCaseDeskManagement",
    blurb: "A complete customer case-management solution on Dynamics 365 Customer Engagement and Dataverse, built to show an end-to-end Power Platform delivery.",
    decisions: [
      "C# plugins for SLA due dates, close-guard validation and notifications, unit-tested with xUnit and FakeXrmEasy.",
      "A custom API called from a ribbon command and from Power Automate, plus a React control showing a live SLA countdown.",
      "Dataverse events published to Azure Service Bus and handled by an Azure Function; the solution is deployed by GitHub Actions.",
    ],
    role: "Designed and built. Source and managed solution are on GitHub.",
    stack: "Dynamics 365 CE · Dataverse · C# plugins · Power Automate · PCF (TypeScript, React) · Azure Functions · GitHub Actions",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
