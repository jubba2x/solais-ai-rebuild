export const SITE = {
  name: "SOLAIS",
  tagline: "ANALYTICS FOR",
  brandMark: "||",
} as const;

export const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "HOW IT WORKS", href: "#how-it-works" },
  { label: "ADVANTAGE", href: "#advantage" },
  { label: "INDUSTRIES", href: "#industries" },
] as const;

export const HERO = {
  pill: "ANALYTICS FOR ||",
  headline: ["VISIBILITY IN", "AI SEARCH"],
  subheading:
    "A visibility and intelligence platform that monitors AI-driven discovery.",
  body: "People don't search for information the way they used to. They ask questions, and AI answers. Solais shows how your brand appears within those answers, and how that visibility shifts over time. It's clarity for a new kind of discovery.",
  cta: "GET STARTED",
} as const;

export const ABOUT = {
  pill: "UNDERSTANDING ||",
  headline: ["WHAT IS", "SOLAIS?"],
  features: [
    {
      title: "VISIBILITY ANALYSIS",
      description:
        "Track brand mentions, prominence, and competitor positioning in AI responses over time.",
    },
    {
      title: "SENTIMENT INSIGHT",
      description:
        "Understand language used, reference confidence, and trust signals in AI descriptions.",
    },
    {
      title: "ACTIONABLE DIRECTION",
      description:
        "Identify visibility gaps and opportunities based on influential sources.",
    },
  ],
} as const;

export const STEPS = [
  {
    number: "01",
    label: "STRATEGISING",
    title: "SET YOUR PROMPTS",
    description:
      "Define market-relevant questions for learning, comparison, and decision-making.",
  },
  {
    number: "02",
    label: "ANALYSING",
    title: "TRACK RESPONSES",
    description:
      "Monitor prompt responses repeatedly to track appearance timing and competitive framing.",
  },
  {
    number: "03",
    label: "OPTIMISING",
    title: "ACT WITH CONFIDENCE",
    description:
      "Use patterns to identify sources influencing visibility and guide content improvements.",
  },
] as const;

export const ADVANTAGES = [
  {
    title: "TRANSPARENT REPORTING",
    description: "Exportable dashboards with full visibility into methodology and data sources.",
  },
  {
    title: "FUNCTIONAL DASHBOARDS",
    description: "Accessible across teams with role-based views and real-time updates.",
  },
  {
    title: "MODEL VISIBILITY",
    description: "Multi-model tracking across ChatGPT, Google AI Overview, Claude, and Perplexity.",
  },
  {
    title: "VERIFIED DATA",
    description: "Real prompt simulation ensuring accuracy and reproducibility of results.",
  },
] as const;

export const INDUSTRIES = [
  {
    title: "MARKETING TEAMS",
    description: "Guide content and messaging decisions with AI visibility data.",
  },
  {
    title: "AGENCIES",
    description: "Benchmark clients with GEO strategy evidence and competitive analysis.",
  },
  {
    title: "BRAND MANAGERS",
    description: "Track AI brand narrative across use cases and monitor sentiment shifts.",
  },
  {
    title: "BUSINESS LEADERS",
    description: "Monitor market perception and competitor movement in AI discovery.",
  },
] as const;

export const CTA = {
  headline: ["TAKE CONTROL OF", "THE CONVERSATION"],
  body: "AI engines have already formed opinions about your brand. Solais gives you a look inside that conversation, and the power to influence how it evolves.",
  cta: "GET STARTED",
  steps: ["SCHEDULE DEMO", "SET PROMPTS", "TRACK PRESENCE"],
} as const;

export const BINARY_STRINGS = [
  "01111011",
  "10100001",
  "00010011",
  "11010110",
  "01001110",
  "10110100",
  "00111001",
  "11100010",
];
