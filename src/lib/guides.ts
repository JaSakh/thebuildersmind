import type { Category } from "./episodes";

export type GuideTableRow = {
  name: string;
  company?: string; // links to /startups/[slug]/ if present
  cells: string[];
};

export type GuideEntry = {
  name: string;
  company?: string;
  origin: string;
  bestFor: string;
  episodeId: string;
  summary: string;
  highlights: string[];
};

export type Guide = {
  slug: string;
  eyebrow: string;
  title: string;
  seoTitle: string;
  description: string;
  tldr: string;
  published: string;
  updated: string;
  readTime: string;
  category: Category;
  tableHeaders: string[];
  tableRows: GuideTableRow[];
  entries: GuideEntry[];
  takeaways: string[];
  faqs: Array<{ q: string; a: string }>;
};

export const guides: Guide[] = [
  {
    slug: "european-ai-app-builders-tested-live",
    eyebrow: "Comparison Guide · App Builders",
    title: "European AI App Builders Tested Live: Natively (Newly) vs. Macaly vs. Ivy vs. Lovable",
    seoTitle: "European AI App Builders Compared: Natively, Macaly, Ivy & Lovable",
    description:
      "First-hand comparison of Europe's top AI app builders and code frameworks tested live on screen — Natively (Newly), Macaly, Ivy, and Lovable — covering mobile apps, full-stack web apps, and enterprise code ownership.",
    tldr: "On The Builder's Mind, we've demoed and built real apps live with Europe's leading AI app builders. Choose Natively (now Newly) for native iOS & Android apps from prompts, Macaly for fast full-stack web apps and micro-SaaS, Ivy when engineering teams need pure C# code ownership for internal tools, and Lovable for rapid general-purpose web prototyping.",
    published: "2026-12-11",
    updated: "2026-12-11",
    readTime: "6 min read",
    category: "App Builders",
    tableHeaders: ["Platform", "Origin", "Target Output", "Best For", "Code Ownership"],
    tableRows: [
      {
        name: "Natively / Newly",
        company: "Natively",
        cells: ["Stockholm, Sweden", "Native iOS & Android apps", "Mobile founders & App Store launches", "Prompt-to-mobile + Supabase backend"],
      },
      {
        name: "Macaly",
        company: "Macaly",
        cells: ["Prague, Czechia", "Full-stack web apps & sites", "Non-technical founders & micro-SaaS MVPs", "Hosted full-stack web apps"],
      },
      {
        name: "Ivy",
        company: "Ivy",
        cells: ["Stockholm, Sweden", "Internal web tools (pure C#)", "Engineering teams & enterprises", "Open-source C# / .NET codebase"],
      },
      {
        name: "Lovable",
        cells: ["Stockholm, Sweden", "Full-stack web apps", "Rapid browser-based prototyping", "GitHub-synced React / TypeScript"],
      },
      {
        name: "Cloudgeni (Companion)",
        company: "Cloudgeni",
        cells: ["Norway", "Cloud security & DevOps", "Securing AI-built / vibe-coded apps", "Automated cloud infra hardening"],
      },
    ],
    entries: [
      {
        name: "Natively (now Newly)",
        company: "Natively",
        origin: "Stockholm, Sweden",
        bestFor: "Shipping native iOS and Android apps from natural-language prompts",
        episodeId: "WP08fBfDaXo",
        summary:
          "Co-founded by Timothy Lindblom in Stockholm, Natively (rebranded to Newly) focuses squarely on mobile — turning prompts into native mobile apps wired to backends like Supabase and ready for App Store deployment. On the show, Timothy built a gym session tracker mobile app live on screen, and we also ran a 2-prompt workout app tutorial with Newly.",
        highlights: [
          "Purpose-built for native mobile UX rather than wrapping web views",
          "Built-in Supabase backend integration and streamlined App Store / TestFlight shipping",
          "Demoed live in both a 52-minute founder breakdown and hands-on tutorials",
        ],
      },
      {
        name: "Macaly",
        company: "Macaly",
        origin: "Prague, Czechia",
        bestFor: "Launching websites and full-stack micro-SaaS MVPs in minutes",
        episodeId: "2GZvFmL0I5A",
        summary:
          "Built in Prague by serial founder Petr Brzek (former Avocode co-founder) and team, Macaly turns plain-language and voice prompts into live websites and full-stack web apps. Macaly hit $1K MRR within 3 days of launch and was later acquired by European hosting group team.blue.",
        highlights: [
          "Accessible to non-technical founders while still fast enough for developer prototyping",
          "Live demo covers going from blank prompt to deployed micro-SaaS & website",
          "Proven rapid GTM execution: $1K MRR in 3 days via Product Hunt and community launches",
        ],
      },
      {
        name: "Ivy (“Yes Code” Framework)",
        company: "Ivy",
        origin: "Stockholm, Sweden",
        bestFor: "Engineering teams building secure internal tools in pure C#",
        episodeId: "7bfoqf2PuS0",
        summary:
          "Created by Stockholm serial founder Niels Bosma (one IPO and one exit), Ivy flips the no-code premise into 'Yes Code' — an open-source .NET/C# framework optimized for LLM code generation. Instead of maintaining separate frontend and backend stacks, developers generate reactive web UIs and backend logic in one type-safe C# codebase.",
        highlights: [
          "Open-source framework with zero vendor lock-in and full code auditability",
          "Eliminates the frontend/backend split for enterprise .NET teams building internal tools",
          "Live demo shows building a complete podcast management app in minutes",
        ],
      },
      {
        name: "Lovable (AI Showdown Walkthrough)",
        origin: "Stockholm, Sweden",
        bestFor: "Fast browser-first web prototyping across multiple frontier LLMs",
        episodeId: "dNxIiaHwO_E",
        summary:
          "In our hands-on AI Showdown tutorial, we put Lovable head-to-head alongside OpenAI, Google, and Anthropic workflows — and multiple founders on the show (including Timothy Lindblom of Natively and Sebastian Thunman of Strawberry) broke down Lovable's storytelling and distribution playbook.",
        highlights: [
          "Strong browser-based iteration speed for landing pages and React web apps",
          "Frequently paired with specialized tools like Cloudgeni for production security",
          "Case study in European founder-led storytelling and viral launch distribution",
        ],
      },
    ],
    takeaways: [
      "Pick by deployment target first: Natively/Newly dominates native mobile apps, Macaly & Lovable excel at web MVPs, and Ivy wins when enterprise IT requires auditable code in C#.",
      "Prompting is an iterative architecture skill — the best live demos start with a clear single-screen user flow before adding auth, databases, and payments.",
      "Don't skip cloud security after vibe coding: as Cloudgeni CEO Davlet Dzhakishev demonstrated on the show, AI-generated apps often ship with misconfigured permissions unless hardened before launch.",
    ],
    faqs: [
      {
        q: "Which European AI app builder is best for iOS and Android mobile apps?",
        a: "Natively (now Newly), founded in Stockholm by Timothy Lindblom, is purpose-built for generating native iOS and Android apps from natural-language prompts with Supabase integration and App Store deployment.",
      },
      {
        q: "What is the difference between no-code / vibe coding and Ivy's 'Yes Code' approach?",
        a: "Vibe-coding tools like Macaly and Lovable optimize for speed from prompt to hosted app for both non-developers and founders, whereas Ivy generates open-source, type-safe C# code inside a single .NET codebase so enterprise teams retain full code ownership and security review.",
      },
      {
        q: "Are apps built with AI app builders safe to put into production?",
        a: "They can be, provided you audit authentication, database row-level security, and cloud permissions. In our Cloudgeni episode and tutorial, Davlet Dzhakishev walks through common security gaps in AI-built apps and how to harden cloud infrastructure before scaling.",
      },
    ],
  },
  {
    slug: "european-ai-agent-startups",
    eyebrow: "Directory & Analysis · AI Agents",
    title: "9 European AI Agent Startups Demoed Live on Screen (2025–2026)",
    seoTitle: "9 Best European AI Agent Startups Demoed Live (2025–2026)",
    description:
      "A curated, live-demoed guide to 9 standout European AI agent startups across Estonia, Sweden, Latvia, and the UK — from agentic browsers and game-testing QA agents to voice AI and sales assistants.",
    tldr: "Europe has produced a wave of pragmatic, vertical AI agent startups solving concrete enterprise and workflow bottlenecks. Every startup in this guide — spanning Estonia, Sweden, Latvia, Norway, and the UK — shared its screen on The Builder's Mind to demo working agents live, not slide decks.",
    published: "2026-12-11",
    updated: "2026-12-11",
    readTime: "7 min read",
    category: "AI Agents",
    tableHeaders: ["Startup", "Origin", "Agent Focus", "Founder Featured"],
    tableRows: [
      { name: "display.dev", company: "display.dev", cells: ["Tallinn, Estonia", "Collaborative workspace for AI agent outputs", "Ott Ilves"] },
      { name: "ManaMind", company: "ManaMind", cells: ["London, UK", "Autonomous QA agents that play video games", "Emil Kostadinov"] },
      { name: "Strawberry", company: "Strawberry", cells: ["Stockholm, Sweden", "Agentic browser with autonomous web companions", "Sebastian Thunman"] },
      { name: "Convershake", company: "Convershake", cells: ["Riga, Latvia", "AI voice agents for contact centers & lenders", "Vitalijs Silins-Ozers"] },
      { name: "Spiich Labs", company: "Spiich Labs", cells: ["Stockholm, Sweden", "AI sales assistant automating 70% of CRM admin", "Johan Torssell"] },
      { name: "SalesForge", company: "SalesForge", cells: ["Tallinn, Estonia", "Agent Frank autonomous outbound SDR ecosystem", "V. Frank Sondors"] },
      { name: "Astute", company: "Astute", cells: ["London, UK", "Dual AI agents for B2B creator partnerships", "Vida Stanić"] },
      { name: "Ayra", company: "Ayra", cells: ["Stockholm, Sweden", "Brand-trained AI marketing & content agents", "Mimmi Liljegren"] },
      { name: "Tano", company: "Tano", cells: ["London, UK", "AI agent (Charlie) automating influencer agencies", "Will Caplan"] },
    ],
    entries: [
      {
        name: "display.dev — “Google Drive for AI Agents”",
        company: "display.dev",
        origin: "Tallinn, Estonia",
        bestFor: "Teams collaborating on HTML & Markdown reports produced by coding agents",
        episodeId: "CNHmSMJVQhA",
        summary:
          "Co-founded by former Pipedrive teammates Ott Ilves and Carl Rannaberg (backed by €470K pre-seed), display.dev lets AI agents in Cursor, Codex, or Claude Code publish specs, prototypes, and reports to shareable URLs where human teammates review, comment, and trigger agent revisions.",
        highlights: [
          "Model-agnostic collaboration layer that works across every major coding agent",
          "Built and operated by a 2-person founding team running agent-native workflows daily",
          "Company-wide pricing instead of punitive per-seat licenses",
        ],
      },
      {
        name: "ManaMind — Autonomous Game-Testing QA Agents",
        company: "ManaMind",
        origin: "London, UK",
        bestFor: "Game studios automating repetitive functional and regression QA",
        episodeId: "DwgZEKRGIDo",
        summary:
          "Co-founded in London by Emil Kostadinov (CEO) and Sabtain Ahmad (CTO), ManaMind raised $1.5M pre-seed to deploy three coordinated AI agents that perceive games via audio and video, play through builds like human testers, and file actionable bug reports.",
        highlights: [
          "Proprietary visual model built specifically for complex 3D virtual environments",
          "Cuts multi-day manual QA passes down to hours while catching soft-locks",
          "Long-term roadmap extending autonomous testing from games to software and robotics",
        ],
      },
      {
        name: "Strawberry — The Agentic Web Browser",
        company: "Strawberry",
        origin: "Stockholm, Sweden",
        bestFor: "Sales, recruiting, and ops teams automating multi-step browser workflows",
        episodeId: "p25af0sQjEk",
        summary:
          "Stockholm-based Strawberry (co-founded by Sebastian Thunman, Charles Maddock, and Arian Hanifi) embeds autonomous AI companions directly inside the browser so agents can click, search, fill forms, and pull data across tabs using your existing logged-in tools.",
        highlights: [
          "Works directly inside the browser without fragile custom API integrations",
          "Demoed live handling multi-agent web research and data extraction",
          "No-code companion workflows tailored to everyday knowledge work",
        ],
      },
      {
        name: "Convershake — Contact Center Voice AI Agents",
        company: "Convershake",
        origin: "Riga, Latvia",
        bestFor: "Regulated customer operations and consumer lenders automating voice calls",
        episodeId: "S7W7AB292Mo",
        summary:
          "Co-founded in Riga by former Lokalise engineering leader Vitalijs Silins-Ozers, Convershake builds compliant, multi-language AI voice agents that handle routine inbound and outbound customer calls while preserving audit trails and clear human escalation paths.",
        highlights: [
          "Candid founder perspective on when voice AI beats human agents on cost — and when it doesn't",
          "Built for European compliance (GDPR, disclosures, call recording rules)",
          "Winner of Fintech Startup of the Year at the Latvian Startup Awards",
        ],
      },
      {
        name: "Spiich Labs & SalesForge — Two Contrasting B2B Sales AI Playbooks",
        company: "Spiich Labs",
        origin: "Stockholm, Sweden & Tallinn, Estonia",
        bestFor: "Revenue teams choosing between human-in-the-loop CRM assistants vs. autonomous outbound",
        episodeId: "IM43aZk-62I",
        summary:
          "Comparing Johan Torssell's Spiich Labs (Stockholm) with V. Frank Sondors's SalesForge (Tallinn) highlights the central debate in B2B sales AI: Spiich focuses on augmenting human reps by automating 70% of non-selling admin via a browser extension, while SalesForge pairs an entire deliverability stack with autonomous Agent Frank.",
        highlights: [
          "Spiich avoids the 'Platform Trap' by living inside existing CRMs and browser tabs",
          "SalesForge ships a multi-product Forge ecosystem (MailForge, WarmForge, LeadsForge, Agent Frank)",
          "Both episodes feature live product demos and candid revenue/GTM numbers",
        ],
      },
      {
        name: "Astute, Ayra & Tano — AI Agents Reinventing Marketing & Creator Partnerships",
        company: "Astute",
        origin: "London, UK & Stockholm, Sweden",
        bestFor: "B2B and consumer brands scaling creator partnerships and on-brand content",
        episodeId: "GJxZslKw5wQ",
        summary:
          "Across three separate episodes, Vida Stanić (Astute, $1.2M pre-seed), Mimmi Liljegren (Ayra, Stockholm), and Will Caplan (Tano, London) demoed how vertical marketing agents automate creator sourcing, negotiation, brand-consistent content generation, and AI search visibility tracking.",
        highlights: [
          "Astute automates B2B newsletter, podcast, and social creator partnerships",
          "Ayra trains dedicated agents on a company's brand book and tone of voice",
          "Tano's agent Charlie replaces manual influencer agency workflows end-to-end",
        ],
      },
    ],
    takeaways: [
      "The strongest European AI agent startups avoid 'general assistant' hype and pick one high-friction workflow (game QA, lender voice calls, browser research, coding-agent output review).",
      "Distribution and workflow placement matter as much as model quality: living inside the browser (Strawberry, Spiich) or existing URLs (display.dev) dramatically cuts adoption friction.",
      "Nordic and Baltic hubs (Stockholm, Tallinn, Riga) plus London are producing a disproportionate share of capital-efficient, globally competitive agent startups.",
    ],
    faqs: [
      {
        q: "Which European cities are leading in AI agent startups?",
        a: "Based on the founders featured on The Builder's Mind, Stockholm (Strawberry, Spiich Labs, Ayra), Tallinn (display.dev, SalesForge), Riga (Convershake), and London (ManaMind, Tano, Astute) are major hubs for vertical European AI agent startups.",
      },
      {
        q: "What makes vertical AI agents different from general chatbots like ChatGPT?",
        a: "Vertical AI agents connect directly to domain workflows and take multi-step actions — such as playing video game builds to file bug reports (ManaMind), executing browser tasks across CRMs (Strawberry), or publishing versioned team deliverables (display.dev).",
      },
    ],
  },
  {
    slug: "bootstrapped-european-saas-playbooks",
    eyebrow: "Founder Playbooks · Bootstrapping & Growth",
    title: "Bootstrapped & Capital-Efficient European SaaS Playbooks",
    seoTitle: "Bootstrapped European SaaS Playbooks: Sliplane, Arcads & More",
    description:
      "Real numbers and growth playbooks from bootstrapped and capital-efficient European founders featured on The Builder's Mind — including Sliplane (40% MoM without VC), Arcads ($7M ARR in 12 months), Macaly ($1K MRR in 3 days), and Bookl.ee.",
    tldr: "You don't need a mega-round in San Francisco to build fast-growing software. Across our interviews with Sliplane (Germany), Arcads (France), Macaly (Czechia), Bilance (Estonia), Supliful (Latvia), and Bookl.ee (Latvia), European founders shared exact distribution, pricing, and product-led playbooks that scaled revenue profitably.",
    published: "2026-12-11",
    updated: "2026-12-11",
    readTime: "6 min read",
    category: "Founder Stories",
    tableHeaders: ["Startup", "Origin", "Traction Discussed", "Core Growth Lever"],
    tableRows: [
      { name: "Arcads", company: "Arcads", cells: ["France", "$7M ARR in 12 months", "Viral TikTok/LinkedIn demos + transparent AI hooks"] },
      { name: "Sliplane", company: "Sliplane", cells: ["Germany", "20–40% MoM growth, 0 VC", "Developer content marketing + EU cloud sovereignty"] },
      { name: "Macaly", company: "Macaly", cells: ["Prague, Czechia", "$1K MRR in 3 days (later acquired)", "Product Hunt launch + rapid vibe-coding demos"] },
      { name: "Bilance", company: "Bilance", cells: ["Tallinn, Estonia", "700 first-week users, 27+ EU countries", "Podcast/community launch + localized EU pricing"] },
      { name: "Supliful", company: "Supliful", cells: ["Riga, Latvia", "Global creator wellness platform", "Creator-led private-label fulfillment flywheel"] },
      { name: "Bookl.ee", company: "Bookl.ee", cells: ["Riga, Latvia", "Bootstrapped STR direct-booking SaaS", "Solving Airbnb host fee pain with 5-minute setup"] },
    ],
    entries: [
      {
        name: "Sliplane — 20–40% Monthly Growth Against AWS Without VC",
        company: "Sliplane",
        origin: "Germany",
        bestFor: "Lesson in competing with hyperscalers via simplicity, content, and EU hosting",
        episodeId: "BPykE8naiV0",
        summary:
          "Jonas Scholz co-founded Sliplane in Germany to make Docker container hosting dead simple — without Kubernetes overhead or hyperscaler bill shock. By contracting early while building, leaning into opinionated developer content, and riding European demand for GDPR-friendly infrastructure, Sliplane compounded 20–40% month-over-month completely bootstrapped.",
        highlights: [
          "Funded early development through consulting/contracting rather than dilutive equity",
          "Turned European data sovereignty (GDPR, Cloud Act concerns) into a clear positioning moat",
          "Proved tiny two-person teams can run reliable multi-region container infrastructure",
        ],
      },
      {
        name: "Arcads — $0 to $7M ARR in 12 Months via Organic Video Demos",
        company: "Arcads",
        origin: "France",
        bestFor: "Lesson in product-as-marketing and viral short-form distribution",
        episodeId: "U5WiZIXvqp4",
        summary:
          "Co-founded in France by Romain Torres and Dylan Fournier, Arcads validated AI UGC video ads manually as a service before building self-serve software. Once a customer's Arcads-generated video went viral on social media, transparent 'I am AI-generated' creative hooks and aggressive LinkedIn/TikTok distribution propelled Arcads to $7M ARR in 12 months without traditional VC rounds.",
        highlights: [
          "Validated willingness to pay as a service before writing dashboard code",
          "Used the product itself to generate ads that drove direct customer acquisition",
          "Lean, profitable team execution before raising an optional growth round later",
        ],
      },
      {
        name: "Bilance & Bookl.ee — Winning Niches Inside Europe",
        company: "Bilance",
        origin: "Tallinn, Estonia & Riga, Latvia",
        bestFor: "Lesson in focusing on painful local infrastructure that US startups ignore",
        episodeId: "ItDunN5GWDU",
        summary:
          "Both Mihkel Vetemaa (Bilance, connecting fragmented European banks across 27+ countries) and Ādams Taranda (Bookl.ee, helping short-term rental hosts win direct bookings outside Airbnb) proved that unsexy, fragmented European markets create durable, high-retention businesses when founders stick through the early grind.",
        highlights: [
          "Bilance got 700 trial users in week one from an organic podcast announcement",
          "Tailoring subscription pricing per European country improved conversion",
          "Bookl.ee built a clear ROI pitch around saving hosts platform commissions",
        ],
      },
      {
        name: "Thera & Supliful — Turning Weekend Projects & Creator Needs into Revenue",
        company: "Thera",
        origin: "Europe & Riga, Latvia",
        bestFor: "Lesson in shipping small, validating fast, and compounding retention",
        episodeId: "WtGZAoxAhBY",
        summary:
          "Natasha Chobat shared how bootstrapping a weekend project led to 3x revenue growth at Thera, while Martins Lasmanis (Supliful) unpacked how empowering creators to launch supplement and wellness brands with zero upfront inventory created a repeatable B2B2C growth engine.",
        highlights: [
          "Start with a focused weekend MVP to test real user pull before over-engineering",
          "Align your business model directly with your customers' revenue upside",
        ],
      },
    ],
    takeaways: [
      "Service-first or consulting-funded starts (Arcads, Sliplane) de-risk product-market fit without burning investor capital.",
      "Showing the product working in public — short demos on LinkedIn, X, TikTok, and YouTube — consistently outperforms paid ads for early European SaaS teams.",
      "Fragmented European constraints (GDPR, local banks, multi-language classrooms) look like headaches to US competitors, which makes them defensible moats for European founders.",
    ],
    faqs: [
      {
        q: "Can a bootstrapped European startup compete against venture-backed US competitors?",
        a: "Yes. Founders like Jonas Scholz (Sliplane, growing 20–40% MoM against AWS) and Romain Torres (Arcads, reaching $7M ARR in 12 months) won by focusing on faster shipping, sharper positioning, EU data sovereignty, and organic demo-led distribution.",
      },
      {
        q: "What marketing channels work best for bootstrapped SaaS founders in Europe?",
        a: "Across our founder interviews, the top repeatable channels are showing live product demos on LinkedIn, X, and TikTok (Arcads, Macaly), technical SEO and developer tutorials (Sliplane, display.dev), and targeted podcast and community launches (Bilance).",
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
