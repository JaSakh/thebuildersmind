import { site } from "@/lib/site";
import SubmitForm from "./SubmitForm";

export default function Newsletter({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`rounded-2xl border border-line bg-panel/70 ${compact ? "p-5" : "p-7 md:p-9"}`}>
      <div className={compact ? "space-y-4" : "grid items-center gap-6 md:grid-cols-[1.3fr_1fr]"}>
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
            The Builder&apos;s Brief
          </p>
          <h2 className={`font-bold tracking-tight text-ink ${compact ? "text-lg" : "text-2xl"}`}>
            New European products, before everyone else finds them.
          </h2>
          <p className="text-sm leading-relaxed text-mute">
            One note per episode: the product, the demo highlights, the founder&apos;s key lesson, and the tools they use.
          </p>
        </div>
        {site.newsletterEnabled ? (
          <SubmitForm
            subject="Newsletter signup"
            submitLabel="Subscribe"
            success="You're in. Watch your inbox for the next episode."
            className={compact ? "flex flex-col gap-2.5" : "flex flex-col gap-2.5 sm:flex-row"}
          >
            <input
              className="input"
              type="email"
              name="email"
              required
              placeholder="you@startup.com"
              aria-label="Email address"
            />
          </SubmitForm>
        ) : (
          <div className={`flex flex-wrap gap-2.5 ${compact ? "flex-col" : "md:justify-end"}`}>
            <a href={site.founder.links.substack} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Subscribe on Substack ↗
            </a>
            <a href={site.links.youtubeSubscribe} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              YouTube ↗
            </a>
            <a href={site.links.spotify} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Spotify ↗
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
