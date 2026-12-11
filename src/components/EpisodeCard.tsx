import Link from "next/link";
import { FullEpisode, slugOf, thumb } from "@/lib/episodes";

function formatShortDate(published?: string): string | null {
  if (!published) return null;
  const d = new Date(`${published}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).toUpperCase();
}

export default function EpisodeCard({ ep }: { ep: FullEpisode }) {
  const dateLabel = formatShortDate(ep.published);
  const metaParts = [dateLabel, ep.guest?.toUpperCase(), ep.company?.toUpperCase()].filter(Boolean);
  const metaLine = metaParts.length > 0 ? metaParts.join(" · ") : ep.category.toUpperCase();

  return (
    <Link href={`/episodes/${slugOf(ep)}/`} className="group flex flex-col">
      <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumb(ep.id)}
          alt={`${ep.title}${ep.guest ? ` — ${ep.guest}` : ""}${ep.company ? ` (${ep.company})` : ""}`}
          width={1280}
          height={720}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 ease-out group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 grid place-items-center bg-black/0 transition duration-200 group-hover:bg-black/20"
        >
          <span className="grid h-10 w-10 scale-90 place-items-center rounded-full bg-white/95 text-sm text-ink opacity-0 shadow-md transition duration-200 group-hover:scale-100 group-hover:opacity-100">
            ▶
          </span>
        </span>
        {ep.duration && (
          <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[11px] font-medium text-white">
            {ep.duration}
          </span>
        )}
        {ep.kind === "tutorial" && (
          <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[11px] font-semibold text-white">
            Tutorial
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col gap-1.5">
        <p className="truncate text-[11px] font-semibold uppercase tracking-[0.06em] text-mute">
          {metaLine}
        </p>
        <h3 className="line-clamp-2 text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
          {ep.title}
        </h3>
        {ep.notes && (
          <p className="line-clamp-2 text-[13px] leading-relaxed text-mute">
            {ep.notes}
          </p>
        )}
      </div>
    </Link>
  );
}
