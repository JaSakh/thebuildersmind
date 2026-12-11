"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { episodes, type FullEpisode } from "@/lib/episodes";
import EpisodeCard from "./EpisodeCard";

type Tab = "latest" | "featured" | "tutorials";

const searchText = (e: FullEpisode) =>
  [e.title, e.guest, e.company, e.role, e.category, e.notes, ...(e.takeaways ?? [])]
    .join(" ")
    .toLowerCase();

export default function HomeEpisodeShelf() {
  const [tab, setTab] = useState<Tab>("latest");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let base: FullEpisode[];
    if (tab === "featured") {
      base = episodes.filter((e) => e.featured);
    } else if (tab === "tutorials") {
      base = episodes.filter((e) => e.kind === "tutorial");
    } else {
      base = episodes;
    }
    if (!q) return base;
    return base.filter((e) => searchText(e).includes(q));
  }, [tab, query]);

  const visible = query.trim() ? filtered : filtered.slice(0, 8);

  const tabs: Array<{ id: Tab; label: string }> = [
    { id: "latest", label: "Latest" },
    { id: "featured", label: "Most watched" },
    { id: "tutorials", label: "Tutorials" },
  ];

  return (
    <section aria-labelledby="home-episodes-heading" className="space-y-6">
      <h2 id="home-episodes-heading" className="sr-only">
        Latest founder demos and tutorials
      </h2>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Episode view"
          className="inline-flex w-fit items-center rounded-full border border-line bg-panel p-1"
        >
          {tabs.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTab(t.id)}
                className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  active
                    ? "bg-white text-ink shadow-xs"
                    : "text-mute hover:text-ink"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search episodes…"
            aria-label="Search episodes"
            className="input !py-2 !pl-9 !text-sm"
          />
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((ep) => (
            <EpisodeCard key={ep.id} ep={ep} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-panel/60 p-10 text-center">
          <p className="text-sm text-mute">No episodes match &ldquo;{query}&rdquo;.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTab("latest");
            }}
            className="btn btn-ghost mt-4"
          >
            Reset filter
          </button>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-line pt-6">
        <Link href="/episodes/" className="btn btn-subtle">
          See all {episodes.length} episodes →
        </Link>
        <Link href="/founders/" className="text-sm font-medium text-mute transition-colors hover:text-ink">
          Browse by startup →
        </Link>
      </div>
    </section>
  );
}
