export type EpisodeFaq = {
  q: string;
  a: string;
};

/**
 * Grounded Q&A pairs for high-intent episodes (rendered as visible FAQs + FAQPage JSON-LD + llms-full.txt).
 * Kept in a server-only module so client episode-browsing bundles stay lightweight.
 */
export const episodeFaqs: Record<string, EpisodeFaq[]> = {
  GJxZslKw5wQ: [
    {
      q: "What does Astute build?",
      a: "Astute is an AI-powered B2B creator partnership and new media platform founded by Vida Stanić. It helps B2B companies discover independent creators across newsletters, podcasts, LinkedIn, and X, manage partnerships, and track campaign impact and AI search visibility.",
    },
    {
      q: "Why does Vida Stanić say B2B marketing is moving beyond traditional SEO and ads?",
      a: "Decision-makers increasingly trust independent creators, podcasts, and newsletters over traditional ads or generic SEO articles. Astute was built to help B2B teams partner with niche creators directly and measure brand score, conversions, and visibility in AI answer engines.",
    },
    {
      q: "How much funding did Astute raise and what traction have they seen?",
      a: "In the episode, Vida Stanić discusses raising a $1.2M pre-seed round in four weeks and acquiring 600+ companies onto the platform.",
    },
  ],
  CNHmSMJVQhA: [
    {
      q: "What is display.dev?",
      a: "display.dev is an Estonian startup co-founded by Ott Ilves (former Pipedrive and ESGRID co-founder) that builds a collaborative workspace — described as a 'Google Drive for AI agents' — where humans and AI agents publish, share, review, and iterate on HTML and Markdown work at permanent URLs.",
    },
    {
      q: "How does display.dev operate with a two-person team?",
      a: "Ott Ilves shares how a two-person founding team in Tallinn uses multiple coding and workflow AI agents daily to ship product updates almost every day, create internal tools and reports, and run B2B marketing across outbound, SEO, Reddit, and Google Ads.",
    },
    {
      q: "How does display.dev defend against OpenAI or Anthropic building a similar feature?",
      a: "By staying model-agnostic across tools like Cursor, Codex, and Claude Code and focusing on deep team collaboration workflows — review comments, access control, version history, and company-wide pricing — rather than standalone model generation.",
    },
  ],
  DwgZEKRGIDo: [
    {
      q: "How does ManaMind use AI agents to test video games?",
      a: "Founded in London by Emil Kostadinov (Co-founder & CEO), ManaMind deploys three autonomous AI agents working together to perceive games via audio and video, play through levels like human QA testers, detect bugs, and produce actionable QA reports.",
    },
    {
      q: "Why did ManaMind build its own AI model instead of relying only on off-the-shelf LLMs?",
      a: "Video games require high visual precision and spatial interaction across complex virtual environments, so ManaMind built proprietary visual models tailored to interactive worlds before expanding toward general software and robotics testing.",
    },
    {
      q: "How much funding has ManaMind raised?",
      a: "ManaMind raised a $1.5M pre-seed round (led by Sure Valley Ventures) to expand its engineering team and proprietary autonomous testing models.",
    },
  ],
  "IM43aZk-62I": [
    {
      q: "Why does Spiich Labs argue AI SDRs are failing in B2B sales?",
      a: "Johan Torssell (Founder & CEO of Stockholm-based Spiich Labs) explains that buyers still want real human relationships in high-value B2B sales. Rather than replacing reps with fully autonomous spam bots, Spiich focuses on automating the 70% of non-selling CRM, research, and admin work so reps spend more time with customers.",
    },
    {
      q: "Why was Spiich Labs built as a browser extension and workflow layer instead of another standalone platform?",
      a: "To avoid the 'Platform Trap' where sales teams refuse to adopt yet another dashboard. Spiich integrates into existing CRMs and browser workflows so reps get AI assistance directly where they already work.",
    },
  ],
  BPykE8naiV0: [
    {
      q: "What is Sliplane and how does it compete with AWS and Google Cloud?",
      a: "Sliplane is a bootstrapped German managed Docker and container hosting platform co-founded by Jonas Scholz. Developers connect a GitHub repository and deploy containers on European infrastructure with domains, SSL, and backups — without managing Kubernetes or complex hyperscaler billing.",
    },
    {
      q: "How fast has Sliplane grown without venture capital?",
      a: "In the episode, Jonas Scholz shares how Sliplane grew 20–40% month-over-month completely bootstrapped, driven by developer-focused content, organic marketing, and strong demand for GDPR-compliant European cloud hosting.",
    },
  ],
  WP08fBfDaXo: [
    {
      q: "What is Natively (now Newly)?",
      a: "Founded in Stockholm by Timothy Lindblom, Natively (later rebranded to Newly) is an AI text-to-mobile app builder that turns natural-language prompts into native iOS and Android apps with backend integrations like Supabase and streamlined App Store deployment.",
    },
    {
      q: "What gets built during the live Natively demo?",
      a: "Timothy Lindblom shares his screen and builds a working gym session tracker mobile app live from scratch, demonstrating prompting techniques, backend integration, and mobile deployment workflows.",
    },
  ],
  U5WiZIXvqp4: [
    {
      q: "What is Arcads and how did it reach $7M ARR in 12 months?",
      a: "Arcads is a French AI video advertising platform co-founded by Romain Torres that turns text scripts into realistic UGC-style performance ads using AI actors. In the interview, Romain breaks down how viral organic demos on TikTok and LinkedIn, paired with rapid product iteration, propelled Arcads from $0 to $7M ARR in its first year.",
    },
    {
      q: "What surprised Romain Torres about their best-performing AI ad?",
      a: "Their top-performing ad opened transparently with 'I am AI-generated,' demonstrating that honesty and clear creative hooks outperform trying to disguise AI-generated UGC.",
    },
  ],
  "2GZvFmL0I5A": [
    {
      q: "What is Macaly and how did it hit $1K MRR in 3 days?",
      a: "Macaly is a Czech AI full-stack web app and website builder co-founded by Petr Brzek (former Avocode co-founder). In the episode, Petr demos building a working web app from natural language prompts and breaks down the Product Hunt launch and distribution strategy that brought Macaly to $1K MRR within 3 days.",
    },
    {
      q: "Who gets the most value from AI vibe-coding tools like Macaly?",
      a: "Petr Brzek discusses how both non-technical founders validating micro-SaaS ideas and experienced developers prototyping full-stack apps quickly use Macaly to go from prompt to live site in minutes.",
    },
  ],
  p25af0sQjEk: [
    {
      q: "What is Strawberry Browser?",
      a: "Strawberry is a Stockholm-based agentic web browser co-founded by Sebastian Thunman (Co-founder & COO) with built-in AI companions that click, search, fill forms, extract data, and execute multi-step workflows across web apps autonomously.",
    },
    {
      q: "What workflows are shown in the live Strawberry demo?",
      a: "Sebastian Thunman demos multi-agent browsing, automated research, reading and extracting web data, and pairing Strawberry's browser agents with AI app builders like Lovable.",
    },
  ],
  RGeEJaPID3Y: [
    {
      q: "What is the SalesForge ecosystem and Agent Frank?",
      a: "Founded in Estonia by V. Frank Sondors, SalesForge is an all-in-one B2B cold outreach and deliverability ecosystem spanning SalesForge, LeadsForge, InfraForge, WarmForge, and MailForge, alongside Agent Frank — an autonomous AI SDR demoed live in this episode.",
    },
    {
      q: "How does SalesForge ship new products so quickly?",
      a: "Frank Sondors explains their philosophy of shipping a new 'Forge' product every three months with a focused engineering team, combining high-velocity product drops with founder-led distribution.",
    },
  ],
  "rkDdZ-S0Nww": [
    {
      q: "What does Trace.Space build?",
      a: "Trace.Space is a Riga, Latvia-based AI-native requirements management platform co-founded by Janis Vavere. It replaces legacy enterprise tools like IBM DOORS so automotive, aerospace, and hardware engineering teams can manage complex product requirements in minutes instead of days.",
    },
    {
      q: "Why did a Latvian startup sell to US enterprise manufacturers first?",
      a: "Janis Vavere explains how Trace.Space validated enterprise demand early, raised a $1.5M pre-seed pre-MVP and a $4M seed round backed by Cherry Ventures, and targeted US and Western hardware manufacturers facing intense software complexity.",
    },
  ],
  yGXnJw__C0o: [
    {
      q: "How did Rizon reach 30,000 users in 10 weeks?",
      a: "Lithuanian fintech founder Ignas Survila shares how Rizon — a global stablecoin neobank giving users instant USD accounts — hit 30K users in 10 weeks by focusing on real digital-dollar demand in emerging markets and executing a tightly targeted launch playbook.",
    },
    {
      q: "Do Rizon users need to understand crypto to use the app?",
      a: "No. Rizon uses stablecoin rails under the hood to deliver instant global USD transfers, accounts, and card spending without forcing users to deal with crypto complexity.",
    },
  ],
  ItDunN5GWDU: [
    {
      q: "What is Bilance and why did its founders focus on Europe?",
      a: "Bilance is an Estonian open-banking personal finance and budgeting app co-founded by brothers Mihkel Vetemaa and Erik Martin Vetemaa. It connects European bank accounts across 27+ countries and categorizes spending automatically with AI.",
    },
    {
      q: "What were the biggest challenges building a consumer fintech app in Europe?",
      a: "Mihkel Vetemaa unpacks fragmented European open-banking APIs, adapting subscription pricing across different EU countries, bootstrapping with personal savings, and acquiring early users through organic community launches.",
    },
  ],
  rXrMd2Dd9HM: [
    {
      q: "How does EditAI help K–12 teachers in the classroom?",
      a: "Founded in Vilnius, Lithuania by Kristina Jonkuvienė and Kęstutis Jovaišas, EditAI helps teachers generate curriculum-aligned, project-based lessons in minutes — growing from 20 to 130+ schools in a single year.",
    },
    {
      q: "Why do EdTech B2B sales cycles often take 3 to 5 years?",
      a: "The EditAI co-founders explain why polite feedback from schools rarely translates directly into budgets, how they validated with 15–20 pilot schools before scaling, and how building long-term institutional trust beats aggressive sales calls.",
    },
  ],
  "7bfoqf2PuS0": [
    {
      q: "What is Ivy, the 'Yes Code' framework?",
      a: "Built in Stockholm by serial founder Niels Bosma, Ivy (ivy.app) is an open-source full-stack C#/.NET framework designed specifically for AI-assisted code generation, allowing teams to build secure internal tools in pure C# without splitting frontend and backend stacks.",
    },
    {
      q: "How does Ivy compare to no-code and vibe-coding app builders?",
      a: "Unlike closed no-code platforms, Ivy generates clean, type-safe C# code that engineering teams own, audit, and deploy securely inside existing enterprise environments.",
    },
  ],
  vaYc74Ldg6I: [
    {
      q: "What security risks come with vibe-coded and AI-built apps?",
      a: "Davlet Dzhakishev (Co-founder & CEO of Cloudgeni) explains what happens behind the scenes when non-engineers ship AI-generated apps — including exposed cloud permissions, misconfigured infrastructure, and compliance gaps — and how Cloudgeni's AI DevOps agents detect and fix cloud security issues automatically.",
    },
  ],
};

export function getEpisodeFaqs(videoId: string): EpisodeFaq[] {
  return episodeFaqs[videoId] ?? [];
}
