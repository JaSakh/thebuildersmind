import youtubeData from "./youtube-data.json";

// All episodes from youtube.com/@thebuildersmind (long-form videos, newest first).
// To add an episode: copy an entry, paste the YouTube video ID, and fill in the fields.
// `notes` and `takeaways` are optional — when filled in they appear on the episode page
// (great for SEO: Google can't read your video, but it can read these).
// Left empty, the page uses the summary and bullet points from the YouTube description.
//
// New uploads are added at the top automatically every morning (scripts/youtube.mjs).
// Chapters, length and publish date come from YouTube: src/lib/youtube-data.json.

export type Category =
  | "AI Agents"
  | "App Builders"
  | "Dev Tools"
  | "Marketing & Sales"
  | "Fintech"
  | "EdTech"
  | "Commerce & Marketplaces"
  | "Founder Stories";

export type CategoryMeta = {
  name: Category;
  slug: string;
  headline: string;
  description: string;
};

export const categoryMeta: Record<Category, Omit<CategoryMeta, "name" | "slug">> = {
  "AI Agents": {
    headline: "European AI Agent Startups & Live Demos",
    description:
      "Autonomous agents, agentic browsers, voice AI, and agent-native collaboration tools built by European founders — demoed live on screen.",
  },
  "App Builders": {
    headline: "AI App Builders & Vibe Coding Live Demos",
    description:
      "Prompt-to-app platforms, mobile app builders, and hands-on tutorials showing how European founders turn natural language into shipped software.",
  },
  "Dev Tools": {
    headline: "European Developer Tools & Cloud Infrastructure Demos",
    description:
      "Bootstrapped cloud hosting, AI code frameworks, cloud security, and systems engineering tools built across Europe and demoed live.",
  },
  "Marketing & Sales": {
    headline: "AI Marketing & B2B Sales Startups in Europe",
    description:
      "AI UGC ad platforms, B2B creator networks, sales assistants, and outbound engines — real demos and growth playbooks from European founders.",
  },
  Fintech: {
    headline: "European Fintech Startups & Live Product Demos",
    description:
      "Stablecoin neobanks, open-banking personal finance apps, and modern European fintech products walked through live by their founders.",
  },
  EdTech: {
    headline: "European EdTech & AI Learning Platforms",
    description:
      "How European EdTech founders are using AI, spaced repetition, and curriculum tools to transform classrooms and higher education.",
  },
  "Commerce & Marketplaces": {
    headline: "European Marketplaces & Creator Commerce Demos",
    description:
      "Marketplace playbooks, creator commerce platforms, and private-label fulfillment products demoed live with founder expansion stories.",
  },
  "Founder Stories": {
    headline: "European Startup Founder Stories & Live Demos",
    description:
      "Candid conversations with bootstrapped and venture-backed European founders covering pivots, early revenue, failures, and live product walkthroughs.",
  },
};

export type CompanyMeta = {
  website?: string;
  country?: string;
  city?: string;
  tagline?: string;
};

/** Verified metadata for featured startups (used on /startups/[slug]/, JSON-LD, and llms-full.txt). */
export const companyMeta: Record<string, CompanyMeta> = {
  Astute: {
    website: "https://www.joinastute.com/",
    country: "United Kingdom",
    city: "London",
    tagline: "AI-powered B2B creator partnership and new media platform.",
  },
  "display.dev": {
    website: "https://display.dev/",
    country: "Estonia",
    city: "Tallinn",
    tagline: "Collaborative workspace for publishing, sharing, and reviewing AI agent outputs.",
  },
  ManaMind: {
    website: "https://manamind.ai/",
    country: "United Kingdom",
    city: "London",
    tagline: "Autonomous AI agents that play video games to find bugs and automate QA.",
  },
  "Spiich Labs": {
    website: "https://spiich.ai/",
    country: "Sweden",
    city: "Stockholm",
    tagline: "AI sales assistant automating non-selling CRM and workflow admin for B2B revenue teams.",
  },
  Sliplane: {
    website: "https://sliplane.io/",
    country: "Germany",
    tagline: "Bootstrapped European managed Docker and container cloud hosting platform.",
  },
  Convershake: {
    website: "https://convershake.com/",
    country: "Latvia",
    city: "Riga",
    tagline: "AI voice agents automating contact center and customer support operations.",
  },
  Newly: {
    website: "https://newly.app/",
    country: "Sweden",
    city: "Stockholm",
    tagline: "AI mobile app builder (formerly Natively) turning prompts into native iOS and Android apps.",
  },
  Ayra: {
    website: "https://ayra.se/en",
    country: "Sweden",
    city: "Stockholm",
    tagline: "Brand-trained AI marketing agents that create and distribute on-brand content.",
  },
  Ivy: {
    website: "https://ivy.app/",
    country: "Sweden",
    city: "Stockholm",
    tagline: "Open-source full-stack C# framework built for AI-assisted internal tool generation.",
  },
  Rizon: {
    website: "https://www.getrizon.com/",
    country: "Lithuania",
    tagline: "Global USD stablecoin neobank for sending, spending, and holding digital dollars.",
  },
  Bilance: {
    website: "https://www.bilanceapp.com/",
    country: "Estonia",
    city: "Tallinn",
    tagline: "Open-banking personal finance and budgeting app built for European bank accounts.",
  },
  EditAI: {
    website: "https://editai.co/",
    country: "Lithuania",
    city: "Vilnius",
    tagline: "AI lesson-planning platform helping K–12 teachers build curriculum-aligned projects.",
  },
  Tingit: {
    website: "https://tingit.com/en",
    country: "Lithuania",
    tagline: "European circular-economy marketplace connecting consumers with local repair craftspeople.",
  },
  Natively: {
    website: "https://newly.app/",
    country: "Sweden",
    city: "Stockholm",
    tagline: "AI text-to-mobile app builder (now Newly) shipping native iOS and Android apps from prompts.",
  },
  Cloudgeni: {
    website: "https://cloudgeni.ai/",
    country: "Norway",
    tagline: "AI agents for self-managing, secure cloud infrastructure and DevOps operations.",
  },
  Arcads: {
    website: "https://www.arcads.ai/",
    country: "France",
    tagline: "AI video ad platform turning scripts into realistic UGC-style performance ads at scale.",
  },
  Supliful: {
    website: "https://supliful.com/",
    country: "Latvia",
    city: "Riga",
    tagline: "Private-label dropshipping platform for launching supplement, beauty, and wellness brands.",
  },
  Macaly: {
    website: "https://www.macaly.com/",
    country: "Czechia",
    city: "Prague",
    tagline: "AI full-stack web application and website builder from natural language prompts.",
  },
  Strawberry: {
    website: "https://strawberrybrowser.com/",
    country: "Sweden",
    city: "Stockholm",
    tagline: "Agentic web browser with built-in AI companions that automate multi-step web workflows.",
  },
  Line0: {
    tagline: "AI backend code generator creating production-ready Express.js APIs synced with GitHub.",
  },
  Tano: {
    website: "https://www.tano.ai/",
    country: "United Kingdom",
    city: "London",
    tagline: "AI-native creator advertising platform automating end-to-end influencer campaigns.",
  },
  SalesForge: {
    website: "https://www.salesforge.ai/",
    country: "Estonia",
    city: "Tallinn",
    tagline: "AI outbound sales and cold email deliverability ecosystem powering Agent Frank.",
  },
  Captiwate: {
    website: "https://www.captiwate.com/",
    country: "Hungary",
    city: "Budapest",
    tagline: "Real-time inbound video call software turning high-intent website visitors into live demos.",
  },
  Katalist: {
    website: "https://www.katalist.ai/",
    country: "Slovenia",
    tagline: "AI storyboarding and video production studio turning scripts into visual scenes.",
  },
  ESGRID: {
    country: "Estonia",
    city: "Tallinn",
    tagline: "AI-assisted value chain ESG compliance and supplier risk management platform.",
  },
  "Trace.Space": {
    website: "https://www.trace.space/",
    country: "Latvia",
    city: "Riga",
    tagline: "AI-native requirements management platform for complex hardware and industrial engineering.",
  },
  Parsera: {
    website: "https://parsera.org/",
    tagline: "Lightweight LLM-powered web scraping library and structured data extraction API.",
  },
  Voovo: {
    website: "https://www.voovostudy.com/",
    country: "Hungary",
    city: "Budapest",
    tagline: "AI-powered microlearning and spaced-repetition flashcard app for students and universities.",
  },
  Thera: {
    tagline: "Bootstrapped consumer product built from a weekend project to 3x revenue growth.",
  },
  "Bookl.ee": {
    website: "https://www.bookl.ee/",
    country: "Latvia",
    city: "Riga",
    tagline: "Direct-booking website builder and digital guestbooks for short-term rental hosts.",
  },
};

export type Episode = {
  id: string; // YouTube video ID
  title: string;
  seoTitle?: string; // Optional custom <title> for search engines
  guest?: string;
  company?: string;
  role?: string; // e.g. "Co-founder & CEO"
  category: Category;
  kind: "episode" | "tutorial";
  duration: string;
  featured?: boolean;
  notes?: string;
  takeaways?: string[];
};

export type Chapter = { start: number; title: string }; // start in seconds

type YouTubeData = {
  published?: string;
  lengthSeconds?: number;
  summary?: string;
  topics?: string[];
  chapters?: Chapter[];
};
const yt = youtubeData as Record<string, YouTubeData>;

const list: Episode[] = [
  // ↓ new episodes are inserted here, newest first
  { id: "GJxZslKw5wQ", title: "Beyond SEO & Ads: The New B2B Marketing Playbook", guest: "Vida Stanić", company: "Astute", role: "Founder & CEO", category: "Marketing & Sales", kind: "episode", duration: "35:47" },
  { id: "CNHmSMJVQhA", title: "The 2-Person Startup Building “Google Drive for AI Agents”", guest: "Ott Ilves", company: "display.dev", role: "Co-founder", category: "AI Agents", kind: "episode", duration: "47:47" },
  { id: "DwgZEKRGIDo", title: "AI Agents That Play Video Games & Find Bugs", guest: "Emil Kostadinov", company: "ManaMind", role: "Co-founder & CEO", category: "AI Agents", kind: "episode", duration: "44:06" },
  { id: "IM43aZk-62I", title: "How AI Replaces 70% of Sales Work (Why AI SDRs are Failing)", guest: "Johan Torssell", company: "Spiich Labs", role: "Founder & CEO", category: "Marketing & Sales", kind: "episode", duration: "49:07" },
  { id: "BPykE8naiV0", title: "Bootstrapped Cloud Hosting Startup: 40% Monthly Growth Without VC Money", guest: "Jonas Scholz", company: "Sliplane", role: "Co-founder", category: "Dev Tools", kind: "episode", duration: "50:21" },
  { id: "S7W7AB292Mo", title: "From Solo Founder to Contact Center AI: How Convershake Reinvents Customer Experience", guest: "Vitalijs Silins-Ozers", company: "Convershake", role: "Co-founder", category: "AI Agents", kind: "episode", duration: "1:04:48" },
  { id: "-_SerOQNPvk", title: "I Built a Workout App from Scratch Using Just 2 Prompts!", company: "Newly", category: "App Builders", kind: "tutorial", duration: "17:32" },
  { id: "rFBBKdT1Z5c", title: "This AI Marketing Tool Automates Everything (Full Demo)", guest: "Mimmi Liljegren", company: "Ayra", role: "Co-founder & CEO", category: "Marketing & Sales", kind: "episode", duration: "57:57" },
  { id: "7bfoqf2PuS0", title: "AI Is Changing Coding Forever: Building Ivy, the “Yes Code” Framework", guest: "Niels Bosma", company: "Ivy", role: "Founder & CEO", category: "Dev Tools", kind: "episode", duration: "38:00" },
  { id: "yGXnJw__C0o", title: "He Built a Global Stablecoin Bank and Hit 30K Users in 10 Weeks", guest: "Ignas Survila", company: "Rizon", role: "Founder & CEO", category: "Fintech", kind: "episode", duration: "42:04" },
  { id: "ItDunN5GWDU", title: "Why European Banks Suck & How Two Brothers Are Fixing Personal Finance", guest: "Mihkel Vetemaa", company: "Bilance", role: "Co-founder & CEO", category: "Fintech", kind: "episode", duration: "39:29" },
  { id: "rXrMd2Dd9HM", title: "From 1-to-25 to 1-to-100: How AI Will Transform Classrooms", guest: "Kristina Jonkuvienė & Kęstutis Jovaišas", company: "EditAI", role: "Co-founders", category: "EdTech", kind: "episode", duration: "1:08:40" },
  { id: "b8ZtBQh9j8w", title: "Building an AI Doctor App in Public: Idea to iOS Launch (Ep. 1)", category: "App Builders", kind: "tutorial", duration: "19:56" },
  { id: "ySbL9TEYqeA", title: "Building a Marketplace Startup: Tingit’s Journey, Demo & Founder Lessons", guest: "Indrė Viltrakytė", company: "Tingit", role: "Co-founder & CEO", category: "Commerce & Marketplaces", kind: "episode", duration: "48:43" },
  { id: "azy6Txg00JA", title: "How to Build an App From Scratch with Natively.dev", company: "Natively", category: "App Builders", kind: "tutorial", duration: "17:49" },
  { id: "WP08fBfDaXo", title: "From Prompt to App Store: AI App Builder Natively Changes the Game", guest: "Timothy Lindblom", company: "Natively", role: "Co-founder & CEO", category: "App Builders", kind: "episode", duration: "52:07", featured: true },
  { id: "eG1raNSrTYk", title: "How to Use Cloudgeni.ai to Secure Your AI App", company: "Cloudgeni", category: "Dev Tools", kind: "tutorial", duration: "7:40" },
  { id: "vaYc74Ldg6I", title: "Vibe Coding & Cloud Security: Who's Securing Your AI-Built Apps?", guest: "Davlet Dzhakishev", company: "Cloudgeni", role: "Co-founder & CEO", category: "Dev Tools", kind: "episode", duration: "43:24" },
  { id: "XViRIkJI8UM", title: "I Built My Own AI Doctor in 30 Minutes (Because Human Doctors Failed Me)", category: "App Builders", kind: "tutorial", duration: "30:16", featured: true },
  { id: "6ecOBPnaHtc", title: "How To Create UGC Ads With AI: Arcads AI Tutorial", guest: "Romain Torres", company: "Arcads", role: "Co-founder & CEO", category: "Marketing & Sales", kind: "tutorial", duration: "14:00" },
  { id: "U5WiZIXvqp4", title: "Arcads.ai: $7M ARR in 12 Months Building AI UGC Ads", guest: "Romain Torres", company: "Arcads", role: "Co-founder & CEO", category: "Marketing & Sales", kind: "episode", duration: "41:14", featured: true },
  { id: "-cocfBDnAE8", title: "How to Set Up a Supliful Store and Start a Supplement Business", company: "Supliful", category: "Commerce & Marketplaces", kind: "tutorial", duration: "5:23" },
  { id: "-8bYAJ7nRd8", title: "How Supliful Lets Creators Build Supplement, Beauty & Wellness Brands With Zero Investment", guest: "Martins Lasmanis", company: "Supliful", role: "Co-founder & CEO", category: "Commerce & Marketplaces", kind: "episode", duration: "48:49" },
  { id: "dNxIiaHwO_E", title: "The AI Showdown: Build Anything Free with Lovable x OpenAI x Google x Anthropic", category: "App Builders", kind: "tutorial", duration: "16:14" },
  { id: "Gpeq-nNu5pQ", title: "Build a Website in 10 Minutes with Macaly, the AI Full-Stack App Builder", company: "Macaly", category: "App Builders", kind: "tutorial", duration: "15:08" },
  { id: "2GZvFmL0I5A", title: "Build SaaS Without Code? Macaly Hits $1K MRR in 3 Days", guest: "Petr Brzek", company: "Macaly", role: "Co-founder & CEO", category: "App Builders", kind: "episode", duration: "42:05" },
  { id: "jySil7tRSOY", title: "How the Strawberry AI Browser Works", company: "Strawberry", category: "AI Agents", kind: "tutorial", duration: "17:05" },
  { id: "LfINPk53318", title: "How to Use Line0, a Code Generator for Backend Developers", company: "Line0", category: "Dev Tools", kind: "tutorial", duration: "7:00" },
  { id: "b_LH_E-2Ox8", title: "Line0: The Cursor for Backend Developers", guest: "Ivan Ivanov", company: "Line0", role: "Founder", category: "Dev Tools", kind: "episode", duration: "44:01" },
  { id: "p25af0sQjEk", title: "Strawberry: The Agentic Browser That Clicks, Searches, and Thinks Like You", guest: "Sebastian Thunman", company: "Strawberry", role: "Co-founder & COO", category: "AI Agents", kind: "episode", duration: "44:32", featured: true },
  { id: "1Kqo2gKmcL8", title: "This AI Agent Is Replacing Entire Influencer Agencies: Meet Charlie", guest: "Will Caplan", company: "Tano", role: "Co-founder & CEO", category: "AI Agents", kind: "episode", duration: "45:27" },
  { id: "RGeEJaPID3Y", title: "Agent Frank, LeadsForge Drop, $10M ARR by 2025: Ship Fast and Sell Hard", guest: "V. Frank Sondors", company: "SalesForge", role: "CEO & Co-founder", category: "Marketing & Sales", kind: "episode", duration: "1:38:50" },
  { id: "mBMUWSxtLj4", title: "Selling in the AI Era: Why It’s Still Worth Betting on Humans", guest: "Krisztian Berecz", company: "Captiwate", role: "Co-founder & CEO", category: "Marketing & Sales", kind: "episode", duration: "59:45" },
  { id: "lHsuvSBdES4", title: "Future of AI Video, 500 Global, $300K ARR, AI vs. Storytelling", guest: "Andraz Zvonar", company: "Katalist", role: "CEO & Co-founder", category: "Founder Stories", kind: "episode", duration: "1:03:45" },
  { id: "i10OfrqkYBA", title: "Post-Sustainability Hype: The ESG Compliance Goldmine", guest: "Oksana Tolmatšova", company: "ESGRID", role: "Co-founder & CEO", category: "Founder Stories", kind: "episode", duration: "58:57" },
  { id: "rkDdZ-S0Nww", title: "Taking on IBM, Future of Engineering & a $10B Opportunity", guest: "Janis Vavere", company: "Trace.Space", role: "Co-founder & CEO", category: "Dev Tools", kind: "episode", duration: "1:14:37" },
  { id: "VGtqt1kejaA", title: "Fail, Learn, Start Again: The Story Behind mowa AI and Parsera", guest: "Misha Zanka", company: "Parsera", role: "Founder", category: "Founder Stories", kind: "episode", duration: "56:13" },
  { id: "tFh38GVOjVU", title: "From Dropout to EdTech Founder: Pivot, Pilots, $500K, and Techstars", guest: "Benedek Herman", company: "Voovo", role: "Founder & CEO", category: "EdTech", kind: "episode", duration: "1:00:39" },
  { id: "WtGZAoxAhBY", title: "Bootstrapping a Weekend Project to 3X Revenue Growth", guest: "Natasha Chobat", company: "Thera", role: "Co-founder", category: "Founder Stories", kind: "episode", duration: "56:36" },
  { id: "yUcu0bLGZj0", title: "Building a SaaS Startup to Beat Airbnb", guest: "Ādams Taranda", company: "Bookl.ee", role: "Co-founder & CEO", category: "Founder Stories", kind: "episode", duration: "54:37" },
];

export const categories: Category[] = [
  "AI Agents",
  "App Builders",
  "Dev Tools",
  "Marketing & Sales",
  "Fintech",
  "EdTech",
  "Commerce & Marketplaces",
  "Founder Stories",
];

export type FullEpisode = Episode & {
  published?: string;
  lengthSeconds?: number;
  chapters: Chapter[];
  /** true when takeaways come from the YouTube description rather than being written by hand */
  autoTakeaways: boolean;
};

export const formatTime = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

export const episodes: FullEpisode[] = list.map((e) => {
  const d = yt[e.id] ?? {};
  return {
    ...e,
    duration: e.duration || (d.lengthSeconds ? formatTime(d.lengthSeconds) : ""),
    notes: e.notes ?? d.summary,
    takeaways: e.takeaways ?? d.topics,
    autoTakeaways: !e.takeaways && !!d.topics?.length,
    published: d.published,
    lengthSeconds: d.lengthSeconds,
    chapters: d.chapters ?? [],
  };
});

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

export const slugOf = (e: Episode) => slugify(e.title);
export const categorySlug = (c: Category) => slugify(c);
export const companySlug = (name: string) => slugify(name);

export const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
export const thumbFallback = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function trimNatural(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  // Prefer clean clause boundaries (parentheticals, colons, dashes) before word truncation.
  const withoutParens = text.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (withoutParens.length <= maxLen && withoutParens.length >= maxLen * 0.55) {
    return withoutParens;
  }
  const colonIdx = text.indexOf(": ");
  if (colonIdx > 12 && colonIdx <= maxLen) {
    const firstClause = text.slice(0, colonIdx).trim();
    if (firstClause.length >= Math.min(20, maxLen * 0.5)) return firstClause;
  }
  const cut = text.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(" ");
  const clean = (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[,;:.!?—–-]+$/, "");
  return `${clean}…`;
}

/**
 * Generates a search-optimized <title> that includes the startup and/or founder name
 * (critical because 19/29 YouTube titles omit both) without awkward mid-phrase truncation.
 */
export function seoTitleOf(ep: Episode): string {
  if (ep.seoTitle) return ep.seoTitle;
  const lower = ep.title.toLowerCase();
  const hasCompany = ep.company ? lower.includes(ep.company.toLowerCase()) : false;
  const firstGuest = ep.guest?.split(" & ")[0];
  const hasGuest = firstGuest ? lower.includes(firstGuest.split(" ")[0].toLowerCase()) : false;

  const core = ep.company && !hasCompany ? `${ep.company}: ${ep.title}` : ep.title;
  const fullBrand = " · The Builder's Mind";
  const shortBrand = " · Builder's Mind";

  // 1. If core + guest fits comfortably with brand (<= 68 chars), include both!
  if (firstGuest && !hasGuest) {
    const withGuest = `${core} (${firstGuest})`;
    if (withGuest.length + fullBrand.length <= 68) return `${withGuest}${fullBrand}`;
    if (withGuest.length + shortBrand.length <= 68) return `${withGuest}${shortBrand}`;
  }

  // 2. If core fits with full or short brand (<= 68 chars), keep the entire title intact.
  if (core.length + fullBrand.length <= 68) return `${core}${fullBrand}`;
  if (core.length + shortBrand.length <= 68) return `${core}${shortBrand}`;

  // 3. Otherwise trim at a natural clause boundary and add guest if it fits cleanly.
  const maxCore = 68 - shortBrand.length; // 51 chars
  if (firstGuest && !hasGuest) {
    const guestTag = ` (${firstGuest})`;
    const budget = maxCore - guestTag.length;
    const candidate = trimNatural(core, budget);
    if (!candidate.endsWith("…") && candidate.length >= 22) {
      return `${candidate}${guestTag}${shortBrand}`;
    }
  }

  return `${trimNatural(core, maxCore)}${shortBrand}`;
}

export function getEpisode(slug: string) {
  return episodes.find((e) => slugOf(e) === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => categorySlug(c) === slug);
}

export function episodesByCategory(category: Category): FullEpisode[] {
  return episodes.filter((e) => e.category === category);
}

export function related(ep: FullEpisode, n = 3) {
  return episodes
    .filter((e) => e.id !== ep.id && (e.category === ep.category || (ep.company && e.company === ep.company)))
    .slice(0, n);
}

export type Person = { name: string; role?: string };
export type Company = {
  name: string;
  slug: string;
  category: Category;
  website?: string;
  country?: string;
  city?: string;
  tagline?: string;
  people: Person[];
  episodes: FullEpisode[];
};

export type Founder = { name: string; company: string; episode: FullEpisode };

/** One entry per guest with a known company: used for founder listings. */
export function founders(): Founder[] {
  const seen = new Set<string>();
  const out: Founder[] = [];
  for (const e of episodes) {
    if (!e.guest || !e.company || seen.has(e.guest)) continue;
    seen.add(e.guest);
    out.push({ name: e.guest, company: e.company, episode: e });
  }
  return out;
}

export function companies(): Company[] {
  const map = new Map<string, Company>();
  for (const e of episodes) {
    if (!e.company) continue;
    const meta = companyMeta[e.company] ?? {};
    const c = map.get(e.company) ?? {
      name: e.company,
      slug: companySlug(e.company),
      category: e.category,
      website: meta.website,
      country: meta.country,
      city: meta.city,
      tagline: meta.tagline,
      people: [],
      episodes: [],
    };
    const known = c.people.find((p) => p.name === e.guest);
    if (e.guest && !known) c.people.push({ name: e.guest, role: e.role });
    else if (known && !known.role) known.role = e.role;
    c.episodes.push(e);
    map.set(e.company, c);
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies().find((c) => c.slug === slug);
}

export function relatedCompanies(company: Company, n = 3): Company[] {
  return companies()
    .filter((c) => c.slug !== company.slug && (c.category === company.category || (company.country && c.country === company.country)))
    .sort((a, b) => Number(b.category === company.category) - Number(a.category === company.category))
    .slice(0, n);
}
