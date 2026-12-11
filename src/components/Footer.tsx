import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Header";

export default function Footer() {
  const social = [
    ["YouTube", site.links.youtube],
    ["Spotify", site.links.spotify],
    ["LinkedIn", site.links.linkedin],
    ["Instagram", site.links.instagram],
    ["TikTok", site.links.tiktok],
  ];

  return (
    <footer className="mt-20 border-t border-line bg-panel/70">
      <div className="mx-auto grid max-w-[1160px] gap-10 px-5 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-mute">{site.description}</p>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-semibold text-ink">Show</p>
          <Link href="/episodes/" className="block text-mute transition-colors hover:text-ink">All episodes</Link>
          <Link href="/tutorials/" className="block text-mute transition-colors hover:text-ink">Product tutorials</Link>
          <Link href="/guides/" className="block text-mute transition-colors hover:text-ink">Comparison guides</Link>
          <Link href="/founders/" className="block text-mute transition-colors hover:text-ink">Featured founders</Link>
          <Link href="/apply/" className="block text-mute transition-colors hover:text-ink">Apply to demo</Link>
          <Link href="/sponsor/" className="block text-mute transition-colors hover:text-ink">Sponsor the show</Link>
          <Link href="/about/" className="block text-mute transition-colors hover:text-ink">About & FAQ</Link>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="font-semibold text-ink">Listen &amp; Follow</p>
          {social.map(([label, href]) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-mute transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
          <a href={`${process.env.NEXT_PUBLIC_BASE_PATH}/feed.xml`} className="block text-mute transition-colors hover:text-ink">
            RSS Feed
          </a>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-mute">
        © {new Date().getFullYear()} {site.name} · Hosted by {site.host} ·{" "}
        <a href={`${process.env.NEXT_PUBLIC_BASE_PATH}/llms.txt`} className="underline underline-offset-2 hover:text-ink">
          llms.txt
        </a>{" "}
        · Website by{" "}
        <a href={site.builtBy.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
          {site.builtBy.name}
        </a>
      </div>
    </footer>
  );
}
