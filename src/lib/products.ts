export type Product = {
  slug: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  color: string;
  icon: string;
  capabilities: string[];
  href: string;
};

export const products: Product[] = [
  {
    slug: "mycure",
    name: "MyCuRe",
    category: "Customer relationships",
    tagline: "Make every customer connection count.",
    description: "Bring customer context, relationship workflows, and sales visibility into one thoughtful workspace.",
    color: "blue",
    icon: "users",
    capabilities: ["Customer 360° context", "Sales pipeline visibility", "Relationship workflows", "Account collaboration"],
    href: "/products/mycure",
  },
  {
    slug: "myresoplan",
    name: "MyResoPlan",
    category: "Business operations",
    tagline: "Bring your business into rhythm.",
    description: "Coordinate people, processes, and day-to-day operations through connected business workflows.",
    color: "green",
    icon: "workflow",
    capabilities: ["Operational workflows", "People and process management", "Business visibility", "Connected modules"],
    href: "/products/myresoplan",
  },
  {
    slug: "mysource",
    name: "MySource",
    category: "AI procurement",
    tagline: "Make sourcing decisions with clarity.",
    description: "Organize procurement requests and compare supplier quotations with a clearer decision trail.",
    color: "purple",
    icon: "shopping-cart",
    capabilities: ["Quote comparison", "Supplier evaluation", "Sourcing workflows", "Decision-ready summaries"],
    href: "/products/mysource",
  },
  {
    slug: "mypulse",
    name: "MyPulse",
    category: "Revenue operations",
    tagline: "Turn revenue signals into momentum.",
    description: "Connect pipeline, performance, and planning to help teams make informed revenue decisions.",
    color: "orange",
    icon: "chart",
    capabilities: ["Revenue visibility", "Pipeline health", "Performance reporting", "Forecast collaboration"],
    href: "/products/mypulse",
  },
  {
    slug: "mysignal",
    name: "MySignal",
    category: "Market intelligence",
    tagline: "See the signals behind the market.",
    description: "Bring market context, competitor observations, and strategic insights into one place.",
    color: "cyan",
    icon: "brain",
    capabilities: ["Market monitoring", "Competitive context", "Insight organization", "Strategic research"],
    href: "/products/mysignal",
  },
  {
    slug: "myvoice",
    name: "MyVoice",
    category: "AI voice agents",
    tagline: "Give every conversation a purpose.",
    description: "Explore intelligent voice experiences for customer interactions and repeatable workflows.",
    color: "pink",
    icon: "audio",
    capabilities: ["Voice-led interactions", "Conversation workflows", "Task automation concepts", "Customer engagement"],
    href: "/products/myvoice",
  },
];

export const productBySlug = (slug: string) => products.find((product) => product.slug === slug);
