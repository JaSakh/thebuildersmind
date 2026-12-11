// Edit this file to change site-wide text and links.

export const newsletterNote = "The newsletter launches soon. We haven't saved your email, so check back then.";

export const site = {
  name: "The Builder's Mind",
  tagline: "Live demos from Europe's top tech founders",
  description:
    "Every episode, a European founder shows their product live — AI tools, app builders, SaaS and no-code — and tells the real story behind it: early prototypes, pivots, and scaling.",
  url: "https://thebuildersmind.show",
  host: "Jahid Sakhi",
  founder: {
    name: "Jahid Sakhi",
    role: "Founder & Host",
    photo: "/team/jahid-sakhi.jpg",
    links: {
      x: "https://x.com/ajahids",
      linkedin: "https://www.linkedin.com/in/jahid-sakhi-0831a8176/",
      substack: "https://substack.com/@ajahid",
    },
    ventures: [
      { name: "Maybe Labs", url: "https://maybelabs.ai/" },
      { name: "ShowMeYourSaaS", url: "https://showmeyoursaas.com/" },
    ],
  },
  builtBy: { name: "Basit Sakhi", url: "https://www.linkedin.com/in/basit-sakhi/" },
  email: "hello@buildersmind.com", // from the old site
  cadence: "New episodes every 1–2 weeks",
  links: {
    youtube: "https://www.youtube.com/@thebuildersmind",
    youtubeSubscribe: "https://www.youtube.com/@thebuildersmind?sub_confirmation=1",
    // Taken from the channel's video descriptions (Nov 2026)
    linkedin: "https://www.linkedin.com/company/the-builder-s-mind-podcast/",
    instagram: "https://www.instagram.com/buildersmind_podcast",
    spotify: "https://open.spotify.com/show/6T0qXsHa5Uy9VCp1xSDA1k",
    tiktok: "https://www.tiktok.com/@buildersmind_pod",
  },
  // Paste a form endpoint (e.g. from formspree.io) in .env.local:
  //   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
  // Without it, forms open the visitor's email app instead.
  // Newsletter boxes are placeholders for now: they show a "launching soon" note and send nothing.
  // To turn it on: set this to true and make sure the form endpoint above is configured.
  newsletterEnabled: false,
  formEndpoint: process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "",
};

export const defaultOgImage = {
  url: `${site.url}/og.png`,
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
};

export function pageMetadata(path: string, title: string, description: string) {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website" as const,
      url: `${site.url}${canonical}`,
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      images: [defaultOgImage],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: `${title} · ${site.name}`,
      description,
      images: [defaultOgImage.url],
    },
  };
}
