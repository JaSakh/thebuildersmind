import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { rootGraphJsonLd, serializeJsonLd } from "@/lib/jsonld";
import { defaultOgImage, site } from "@/lib/site";

const isMirror = Boolean(process.env.NEXT_PUBLIC_BASE_PATH);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  ...(isMirror && { robots: { index: false, follow: false } }),
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: `${site.url}/feed.xml`, title: `${site.name} RSS Feed` }],
      "text/plain": [{ url: `${site.url}/llms.txt`, title: `${site.name} LLMs Index` }],
    },
  },
  title: { default: `${site.name}: ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: {
    type: "website",
    url: `${site.url}/`,
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: [defaultOgImage.url],
  },
};

const siteGraph = rootGraphJsonLd();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteGraph) }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink">
        <Header />
        <main id="main-content" className="mx-auto w-full max-w-[1160px] flex-1 px-5">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
