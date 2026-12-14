// All site copy lives here so the client can edit text without touching layouts.

export type PillarKey = "finance" | "legal" | "liaison";

export type SubService = {
  slug: string;
  title: string;
  short: string;
  intro: string;
  helpWith: string[];
  callUsWhen: string[];
  deliverables: string[];
};

export type Pillar = {
  key: PillarKey;
  label: string; // short label on the B navigator
  title: string;
  href: string;
  color: string;
  tagline: string;
  summary: string;
  children: SubService[];
};

export const site = {
  name: "Brain On Rent",
  descriptor: "Financial · Legal · Liaisoning Advisors",
  // TODO(client): fill these in; empty values are hidden on the site.
  contact: {
    phone: "",
    whatsapp: "", // digits only with country code, e.g. 9198xxxxxxx
    email: "",
    address: "",
  },
};

export const pillars: Pillar[] = [
  {
    key: "finance",
    label: "Finance",
    title: "Financial Advisory",
    href: "/financial-advisory",
    color: "var(--finance)",
    tagline: "Capital, structured to fit the business.",
    summary:
      "We work out how much money you need, in what form, and from whom, then prepare the case that lenders and investors can say yes to.",
    children: [
      {
        slug: "corporate-funding",
        title: "Corporate Funding",
        short: "Term loans, growth capital and fresh lines from banks, NBFCs and investors.",
        intro:
          "Raising money is less about knocking on doors and more about arriving with the right ask. We size the requirement, choose the right mix of debt and equity, and present your business the way a credit committee reads it.",
        helpWith: [
          "Assessing fund requirement against cash flows and repayment capacity",
          "Choosing between banks, NBFCs, private credit and equity partners",
          "Information memorandum, projections and credit notes",
          "Negotiating pricing, security and covenants",
        ],
        callUsWhen: [
          "Expansion is planned but the balance sheet looks stretched",
          "A lender has asked for documents you have never prepared before",
          "Offers are on the table and the terms are hard to compare",
        ],
        deliverables: ["Funding plan", "Lender-ready proposal", "Term sheet review", "Sanction to disbursement follow-up"],
      },
      {
        slug: "project-finance",
        title: "Project Finance",
        short: "Funding for new plants, real estate and infrastructure, tied to project cash flows.",
        intro:
          "New projects are funded on what they will earn, not only on what the promoter owns today. We build that story with numbers that hold up to technical and financial scrutiny.",
        helpWith: [
          "Detailed project reports and financial models",
          "Debt-equity structuring and means of finance",
          "Consortium and multiple banking arrangements",
          "Drawdown planning linked to construction milestones",
        ],
        callUsWhen: [
          "You are moving from idea to land, plant or site",
          "Cost overruns need fresh or additional funding",
          "Lenders want a techno-economic viability view",
        ],
        deliverables: ["DPR and model", "Means of finance", "Lender syndication support", "Disbursement tracking"],
      },
      {
        slug: "structured-finance",
        title: "Structured Finance",
        short: "Bespoke instruments when a plain loan does not fit the situation.",
        intro:
          "Some situations need more than a standard product: promoter funding, acquisition money, receivable-backed lines or mezzanine layers. We design structures that fit the cash flow and the risk.",
        helpWith: [
          "Promoter and holding-company funding",
          "Acquisition and buy-out financing",
          "Receivable, lease-rental and asset-backed structures",
          "Mezzanine and hybrid instruments",
        ],
        callUsWhen: [
          "Regular bank products cannot cover the need",
          "You are buying a business or a stake",
          "Assets are strong but cash flows are uneven",
        ],
        deliverables: ["Structure note", "Investor or lender matching", "Documentation support", "Closing checklist"],
      },
      {
        slug: "debt-restructuring",
        title: "Debt Restructuring",
        short: "Resetting repayment so the business can breathe and recover.",
        intro:
          "When repayments run ahead of earnings, early action keeps more options open. We study the numbers, speak to lenders in their language and work towards a plan both sides can live with.",
        helpWith: [
          "Viability study and restructuring proposal",
          "One-time settlement and rescheduling negotiations",
          "Takeover of loans and refinancing",
          "Lender meetings and follow-through",
        ],
        callUsWhen: [
          "Accounts are close to or already marked overdue",
          "Lenders have issued recall or demand notices",
          "Interest costs are eating into operating profit",
        ],
        deliverables: ["Viability report", "Restructuring proposal", "Negotiation support", "Implementation tracking"],
      },
      {
        slug: "working-capital",
        title: "Working Capital",
        short: "Cash credit, overdraft, bill discounting and supply-chain finance that keep operations moving.",
        intro:
          "Healthy companies still run short of cash between paying suppliers and getting paid. We right-size your limits and match them to how money actually moves through your business.",
        helpWith: [
          "Assessing drawing power and limit enhancement",
          "Cash credit, overdraft and packing credit",
          "Bill and invoice discounting, TReDS and supply-chain lines",
          "Renewal and stock statement hygiene",
        ],
        callUsWhen: [
          "Orders are rising faster than your limits",
          "Renewal is due and the bank has queries",
          "Receivables are stuck and cash is tight",
        ],
        deliverables: ["Limit assessment", "Renewal or enhancement file", "Product comparison", "Ongoing banker coordination"],
      },
    ],
  },
  {
    key: "legal",
    label: "Legal",
    title: "Legal & Corporate",
    href: "/legal-corporate",
    color: "var(--legal)",
    tagline: "Law on your side of the table.",
    summary:
      "From tribunal matters to boardroom restructuring, we help you understand the position, plan the next step and coordinate with the right counsel.",
    children: [
      {
        slug: "nclt-advisory",
        title: "NCLT Advisory",
        short: "Guidance on matters before the National Company Law Tribunal.",
        intro:
          "Tribunal matters move on timelines and procedure as much as on merit. We help you read the situation early, prepare the paperwork and work alongside your advocates through each hearing.",
        helpWith: [
          "Understanding petitions and the likely course of a matter",
          "Preparing documents, replies and supporting records",
          "Oppression, mismanagement and company law matters",
          "Coordination with counsel through hearings",
        ],
        callUsWhen: [
          "You have received a notice or petition from the tribunal",
          "A shareholder dispute is heading to litigation",
          "You need a scheme or approval that requires tribunal sanction",
        ],
        deliverables: ["Case assessment", "Document preparation", "Hearing preparation notes", "Counsel coordination"],
      },
      {
        slug: "ibc-insolvency",
        title: "IBC & Insolvency",
        short: "Support for creditors, promoters and bidders under the Insolvency and Bankruptcy Code.",
        intro:
          "Insolvency proceedings can protect value or destroy it depending on what happens in the first few weeks. We help each side understand its options and act in time.",
        helpWith: [
          "Pre-admission assessment and settlement options",
          "Claims filing and creditor committee support",
          "Resolution plan preparation and evaluation",
          "Pre-packaged insolvency for eligible businesses",
        ],
        callUsWhen: [
          "An application under the Code has been filed or threatened",
          "You are a creditor trying to recover dues",
          "You want to bid for a stressed asset",
        ],
        deliverables: ["Position paper", "Claim and plan documentation", "Negotiation strategy", "Process tracking"],
      },
      {
        slug: "corporate-restructuring",
        title: "Corporate Restructuring",
        short: "Mergers, demergers, group reorganisation and capital changes.",
        intro:
          "As businesses grow, their structure often lags behind. We plan reorganisations that make sense commercially, legally and from a tax point of view, and see them through the approvals.",
        helpWith: [
          "Mergers, amalgamations and demergers",
          "Holding structure and group simplification",
          "Capital reduction and share restructuring",
          "Family business separation and succession structures",
        ],
        callUsWhen: [
          "Group companies have multiplied and become hard to manage",
          "Partners or family members want a clean separation",
          "An investor wants a cleaner structure before investing",
        ],
        deliverables: ["Structure options", "Scheme and step plan", "Approval roadmap", "Execution support"],
      },
      {
        slug: "commercial-disputes",
        title: "Commercial Disputes",
        short: "Recovery, contract disputes and arbitration strategy.",
        intro:
          "Most commercial disputes are about money, time and leverage. We help you see the strongest route, whether that is negotiation, mediation, arbitration or court.",
        helpWith: [
          "Dispute assessment and recovery strategy",
          "Notices, replies and settlement negotiations",
          "Arbitration and mediation support",
          "Coordination with litigation counsel",
        ],
        callUsWhen: [
          "A customer or partner has stopped paying",
          "A contract is being breached or terminated",
          "You have received a legal notice",
        ],
        deliverables: ["Dispute map", "Notice drafting support", "Settlement strategy", "Counsel coordination"],
      },
    ],
  },
  {
    key: "liaison",
    label: "Liaisoning",
    title: "Corporate Liaisoning",
    href: "/corporate-liaisoning",
    color: "var(--liaison)",
    tagline: "Files that actually move.",
    summary:
      "Approvals, licences and registrations handled with proper documentation and steady follow-up with the departments concerned.",
    children: [],
  },
];

export const liaisonServices = [
  { title: "Approvals & licences", text: "Factory, trade, pollution, fire and other operating permissions, prepared and followed up." },
  { title: "Registrations", text: "Company, GST, MSME, import-export and sector-specific registrations." },
  { title: "Land & project clearances", text: "Land use, building plan and project-related permissions." },
  { title: "Government schemes", text: "Identifying applicable subsidies and incentives and filing claims properly." },
  { title: "Department coordination", text: "Tracking files, answering queries and keeping timelines visible." },
  { title: "Compliance calendar", text: "Renewals and filings tracked so nothing lapses quietly." },
];

export const strategicServices = [
  { title: "Business plans that get read", text: "Plans written for lenders, investors and boards, not just for the drawer." },
  { title: "Growth and entry strategy", text: "New markets, new products or new locations, tested against real numbers." },
  { title: "Turnaround planning", text: "A clear, staged plan when performance has slipped." },
  { title: "Board-level sounding board", text: "An experienced outside view for the decisions that keep founders up at night." },
];

export const industries = [
  { name: "Manufacturing", text: "Plant expansion, working capital and operating approvals." },
  { name: "Real Estate & Construction", text: "Project finance, land clearances and developer disputes." },
  { name: "Infrastructure & Energy", text: "Long-tenor funding and multi-department approvals." },
  { name: "Healthcare & Pharma", text: "Hospital funding, licences and regulatory filings." },
  { name: "Hospitality", text: "Hotel projects, restructuring and local permissions." },
  { name: "Trading & Distribution", text: "Working capital, receivable finance and recovery." },
  { name: "Education", text: "Campus projects, trust structures and approvals." },
  { name: "Startups & SMEs", text: "First institutional funding and clean corporate structure." },
];

export const insightTopics = [
  { tag: "Finance", title: "Preparing for your first bank sanction", text: "What credit teams look for, and how to present it." },
  { tag: "Legal", title: "Received an IBC notice? The first 14 days", text: "The decisions that matter most early in the process." },
  { tag: "Liaisoning", title: "Why approval files stall", text: "Common gaps in documentation and how to avoid them." },
  { tag: "Finance", title: "Working capital limits explained", text: "Drawing power, margins and stock statements in plain words." },
  { tag: "Legal", title: "Restructuring a family business", text: "Options for separating ownership without disrupting operations." },
  { tag: "Strategy", title: "When to restructure debt", text: "Early signs that a conversation with lenders is due." },
];

export type NavGroup = { label: string; href: string; items: { label: string; href: string }[] };

// "Our Expertise" mega menu
export const expertiseMenu: NavGroup[] = [
  { label: "Financial Advisory", href: "/financial-advisory", items: pillars[0].children.map((c) => ({ label: c.title, href: `/financial-advisory/${c.slug}` })) },
  { label: "Legal & Corporate", href: "/legal-corporate", items: pillars[1].children.map((c) => ({ label: c.title, href: `/legal-corporate/${c.slug}` })) },
  {
    label: "More expertise",
    href: "/corporate-liaisoning",
    items: [
      { label: "Corporate Liaisoning", href: "/corporate-liaisoning" },
      { label: "Strategic Advisory", href: "/strategic-advisory" },
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Expertise", href: "/financial-advisory", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
];

// Every page, for the header search.
export const allPages = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  ...expertiseMenu.flatMap((g) => [{ label: g.label, href: g.href }, ...g.items]).filter((x) => x.label !== "More expertise"),
  { label: "Industries", href: "/industries" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function getPillar(key: PillarKey) {
  return pillars.find((p) => p.key === key)!;
}
