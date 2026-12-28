export type SortKey = "rank" | "name" | "category";

export interface ComparisonRow {
  feature: string;
  product: string;
  competitor: string;
}

export interface Product {
  slug: string;
  name: string;
  initials: string;
  category: string;
  alternativeTo: string;
  tagline: string;
  description: string;
  bestFor: string;
  pricing: string;
  platform: string;
  tags: string[];
  rank: number;
  accent: string;
  accentDark: string;
  pros: string[];
  cons: string[];
  comparison: ComparisonRow[];
}

/**
 * Sample catalog for the AltBoard demo. Product names, competitors, pricing
 * and comparison claims are fictional data used to exercise the UI.
 */
export const products: Product[] = [
  {
    slug: "doclane",
    name: "DocLane",
    initials: "DL",
    category: "Document Control",
    alternativeTo: "PaperDock",
    tagline: "Audit-ready document control without the file-room clutter.",
    description:
      "DocLane keeps version history, approvals and retention rules in one searchable place. Designed for operations teams that need a clear audit trail without a heavyweight ECM rollout.",
    bestFor: "Operations and quality teams that need version history and approvals.",
    pricing: "Free up to 3 users · $12/user/month",
    platform: "Web, self-hosted or cloud",
    tags: ["Self-hosted", "Audit log", "Bulk import"],
    rank: 1,
    accent: "#1d4ed8",
    accentDark: "#60a5fa",
    pros: [
      "Every change records who edited, approved and shared a document.",
      "Bulk import keeps folder structure and tags from a shared drive.",
      "Retention rules run on a schedule instead of manual cleanup.",
    ],
    cons: [
      "No native mobile app; mobile browsers are the supported path.",
      "Advanced workflow branching needs the self-hosted plan.",
    ],
    comparison: [
      { feature: "Audit history on every change", product: "Included", competitor: "Paid add-on" },
      { feature: "Self-hosted option", product: "Yes", competitor: "No" },
      { feature: "Bulk import from folders", product: "Yes", competitor: "Limited" },
    ],
  },
  {
    slug: "relaydesk",
    name: "RelayDesk",
    initials: "RD",
    category: "Customer Support",
    alternativeTo: "HelpGrid",
    tagline: "A shared inbox with keyboard-first triage.",
    description:
      "RelayDesk routes incoming support mail to the right queue, then gets out of the way. Shortcuts cover assignment, status and replies so agents can triage a whole morning without touching a mouse.",
    bestFor: "Small support teams that live in a shared inbox.",
    pricing: "$15/seat/month · 14-day trial",
    platform: "Web and desktop web app",
    tags: ["Shared inbox", "SLAs", "Macros"],
    rank: 2,
    accent: "#0f766e",
    accentDark: "#5eead4",
    pros: [
      "Keyboard-first triage with a documented shortcut sheet.",
      "SLA timers are visible on every conversation row.",
      "Macros support variables and preview before sending.",
    ],
    cons: [
      "No built-in live chat widget.",
      "Reporting stops at queue-level summaries.",
    ],
    comparison: [
      { feature: "Shared inbox", product: "Yes", competitor: "Yes" },
      { feature: "Keyboard-first triage", product: "Full shortcuts", competitor: "Partial" },
      { feature: "Flat per-seat pricing", product: "Yes", competitor: "Tiered" },
    ],
  },
  {
    slug: "cadence",
    name: "Cadence",
    initials: "CD",
    category: "Project Management",
    alternativeTo: "TaskFlow",
    tagline: "A calm weekly board for small product teams.",
    description:
      "Cadence replaces endless backlog grooming with a weekly plan that everyone can read. Cards carry one owner, one status and a short update, so stand-up notes stay short.",
    bestFor: "Product teams of 4–15 who plan in weekly cycles.",
    pricing: "$8/user/month · free under 5 users",
    platform: "Web, iOS, Android",
    tags: ["Weekly board", "Timeline", "Async updates"],
    rank: 3,
    accent: "#6d28d9",
    accentDark: "#c4b5fd",
    pros: [
      "One-screen weekly plan with a built-in archive of past weeks.",
      "Async updates keep comments attached to the card.",
      "Timeline view exports a read-only link for stakeholders.",
    ],
    cons: [
      "No Gantt dependency scheduling.",
      "Limited custom fields on the free plan.",
    ],
    comparison: [
      { feature: "Weekly cycle board", product: "Built in", competitor: "Template only" },
      { feature: "Read-only stakeholder link", product: "Yes", competitor: "Paid plan" },
      { feature: "Free under 5 users", product: "Yes", competitor: "No" },
    ],
  },
  {
    slug: "pulseboard",
    name: "Pulseboard",
    initials: "PB",
    category: "Analytics",
    alternativeTo: "MetricPulse",
    tagline: "Privacy-first product analytics you can self-host.",
    description:
      "Pulseboard tracks funnels and retention without cookies or third-party scripts. Events land in your own database, and dashboards are built from a small query builder instead of a proprietary DSL.",
    bestFor: "Teams that want product analytics without sending data to a vendor.",
    pricing: "Free up to 100k events/month · self-host free",
    platform: "Web dashboard, Docker image",
    tags: ["Self-hosted", "Funnels", "Cookieless"],
    rank: 4,
    accent: "#c2410c",
    accentDark: "#fdba74",
    pros: [
      "Cookieless tracking script is under 2 KB.",
      "Funnels and retention share the same event definitions.",
      "Docker image includes a Postgres migration path.",
    ],
    cons: [
      "No session replay.",
      "Self-hosting needs someone comfortable with Docker.",
    ],
    comparison: [
      { feature: "Cookieless tracking", product: "Default", competitor: "Optional" },
      { feature: "Self-hosted deployment", product: "Yes", competitor: "No" },
      { feature: "Free tier", product: "100k events", competitor: "20k events" },
    ],
  },
  {
    slug: "contrastkit",
    name: "ContrastKit",
    initials: "CK",
    category: "Design",
    alternativeTo: "CanvasPro",
    tagline: "Design tokens and accessibility checks in one canvas.",
    description:
      "ContrastKit is a small design surface built around tokens. Change a semantic color once and every component shows whether its text and UI pairs still pass contrast targets.",
    bestFor: "Designers and frontend engineers maintaining a component library.",
    pricing: "$10/editor/month",
    platform: "Web",
    tags: ["Tokens", "Contrast", "Handoff"],
    rank: 5,
    accent: "#be185d",
    accentDark: "#f9a8d4",
    pros: [
      "Contrast checks run on token pairs, not one-off swatches.",
      "Token export targets CSS variables and JSON.",
      "Comments attach to components instead of coordinates.",
    ],
    cons: [
      "Not a general-purpose illustration tool.",
      "Prototype interactions are limited to common patterns.",
    ],
    comparison: [
      { feature: "Token contrast checks", product: "Built in", competitor: "Plugin" },
      { feature: "CSS variable export", product: "Yes", competitor: "Manual" },
      { feature: "Component comment threads", product: "Yes", competitor: "Canvas only" },
    ],
  },
  {
    slug: "deploynote",
    name: "DeployNote",
    initials: "DN",
    category: "Developer Tools",
    alternativeTo: "NoteStack",
    tagline: "Release notes that stay close to your code.",
    description:
      "DeployNote turns merged pull requests into a draft changelog, then publishes a clean public page. Posts are plain Markdown files, so docs live beside the code they describe.",
    bestFor: "Engineering teams that ship frequently and publish changelogs.",
    pricing: "Free for public projects · $9/month per team",
    platform: "Web, CLI, GitHub Action",
    tags: ["Changelog", "Markdown", "API"],
    rank: 6,
    accent: "#4338ca",
    accentDark: "#a5b4fc",
    pros: [
      "Changelog drafts are generated from merged pull requests.",
      "Markdown source stays in the repository.",
      "RSS and JSON feeds are on by default.",
    ],
    cons: [
      "No long-form knowledge base editor.",
      "Email digests are limited to weekly sends.",
    ],
    comparison: [
      { feature: "Draft from merged PRs", product: "Yes", competitor: "No" },
      { feature: "Markdown in repository", product: "Yes", competitor: "Database only" },
      { feature: "Public changelog page", product: "Included", competitor: "Paid add-on" },
    ],
  },
  {
    slug: "inboxzero",
    name: "InboxZero",
    initials: "IZ",
    category: "Customer Support",
    alternativeTo: "ChatWave",
    tagline: "Lightweight support chat with async handoff.",
    description:
      "InboxZero keeps conversations short by letting visitors ask asynchronously and pick up later. Handoffs pass along the full thread and the visitor's local time so nobody has to ask twice.",
    bestFor: "Small SaaS teams offering chat without 24/7 coverage.",
    pricing: "$19/month per workspace",
    platform: "Web widget and dashboard",
    tags: ["Live chat", "Async", "Routing"],
    rank: 7,
    accent: "#15803d",
    accentDark: "#86efac",
    pros: [
      "Async threads keep working after the visitor closes the tab.",
      "Handoff notes and local time travel with the conversation.",
      "Widget loads on demand, not on first paint.",
    ],
    cons: [
      "Limited to 3 seats per workspace on the flat plan.",
      "No voice or video calls.",
    ],
    comparison: [
      { feature: "Async conversation handoff", product: "Built in", competitor: "No" },
      { feature: "Flat workspace pricing", product: "Yes", competitor: "Per seat" },
      { feature: "Local time in handoff", product: "Yes", competitor: "No" },
    ],
  },
  {
    slug: "routemap",
    name: "RouteMap",
    initials: "RM",
    category: "Project Management",
    alternativeTo: "PlanDeck",
    tagline: "Issue tracking for teams who plan in spreadsheets.",
    description:
      "RouteMap imports an existing spreadsheet and turns each row into a trackable issue. Filters and saved views keep the planning style your team already knows without losing links or status history.",
    bestFor: "Teams moving from spreadsheets to structured issue tracking.",
    pricing: "$6/user/month",
    platform: "Web",
    tags: ["CSV import", "Roadmaps", "Filters"],
    rank: 8,
    accent: "#b45309",
    accentDark: "#fcd34d",
    pros: [
      "CSV import maps columns with a visible preview.",
      "Saved views share URL-safe filter links.",
      "Roadmaps derive from starting dates already on issues.",
    ],
    cons: [
      "No native mobile apps.",
      "Automation rules cap at 10 per workspace.",
    ],
    comparison: [
      { feature: "CSV import with preview", product: "Yes", competitor: "No" },
      { feature: "Shareable filter URLs", product: "Yes", competitor: "Partial" },
      { feature: "Unlimited saved views", product: "Yes", competitor: "Paid plan" },
    ],
  },
];

export const categories = [...new Set(products.map((product) => product.category))].sort();

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3): Product[] {
  const current = getProduct(slug);
  if (!current) return [];
  const sameCategory = products.filter(
    (product) => product.slug !== slug && product.category === current.category,
  );
  const others = products.filter(
    (product) => product.slug !== slug && product.category !== current.category,
  );
  return [
    ...sameCategory.sort((a, b) => a.rank - b.rank),
    ...others.sort((a, b) => a.rank - b.rank),
  ].slice(0, limit);
}

export interface FilterState {
  query: string;
  category: string;
  sort: SortKey;
}

export function filterProducts(list: Product[], state: FilterState): Product[] {
  const tokens = state.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const category = state.category.trim();

  const filtered = list.filter((product) => {
    if (category && category !== "All" && product.category !== category) return false;
    if (tokens.length === 0) return true;
    const haystack = [
      product.name,
      product.alternativeTo,
      product.tagline,
      product.category,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase();
    return tokens.every((token) => haystack.includes(token));
  });

  return [...filtered].sort((a, b) => {
    if (state.sort === "name") return a.name.localeCompare(b.name);
    if (state.sort === "category") {
      return a.category.localeCompare(b.category) || a.rank - b.rank;
    }
    return a.rank - b.rank;
  });
}
