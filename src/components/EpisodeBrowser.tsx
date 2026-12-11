"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { categories, categorySlug, episodes, type FullEpisode } from "@/lib/episodes";
import EpisodeCard from "./EpisodeCard";

// Everything a visitor might search for, including tools named in summaries and chapters.
const searchText = (e: FullEpisode) =>
  [e.title, e.guest, e.company, e.role, e.category, e.notes, ...(e.takeaways ?? []), ...e.chapters.map((c) => c.title)]
    .join(" ")
    .toLowerCase();

export default function EpisodeBrowser() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("All");
  const [kind, setKind] = useState<"all" | "episode" | "tutorial">("all");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");
    if (initialQ) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setQ(initialQ);
    }
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return episodes.filter(
      (e) =>
        (cat === "All" || e.category === cat) &&
        (kind === "all" || e.kind === kind) &&
        (!s || searchText(e).includes(s)),
    );
  }, [q, cat, kind]);

  return (
    <div id="search" className="scroll-mt-32 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div
          className="inline-flex w-fit items-center rounded-full border border-line bg-panel p-1"
          role="group"
          aria-label="Filter by format"
        >
          {(["all", "episode", "tutorial"] as const).map((k) => {
            const active = kind === k;
            return (
              <button
                key={k}
                type="button"
                aria-pressed={active}
                onClick={() => setKind(k)}
                className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
                  active ? "bg-white text-ink shadow-xs" : "text-mute hover:text-ink"
                }`}
              >
                {k === "all" ? "All formats" : k === "episode" ? "Founder episodes" : "Tutorials"}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:max-w-sm">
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
            className="input !py-2 !pl-9 !text-sm"
            placeholder="Search founders, companies, tools, topics…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Search episodes"
          />
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filter by topic">
        {["All", ...categories].map((c) => {
          const active = cat === c;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={active}
              onClick={() => setCat(c)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-mute hover:border-[#c9c8c3] hover:text-ink"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-mute">
          {list.length} {list.length === 1 ? "video" : "videos"}
        </p>
        {cat !== "All" && (
          <Link
            href={`/topics/${categorySlug(cat as (typeof categories)[number])}/`}
            className="text-xs font-medium text-brand hover:underline"
          >
            Open {cat} hub →
          </Link>
        )}
      </div>

      {list.length ? (
        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((e) => (
            <EpisodeCard key={e.id} ep={e} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-panel/60 p-10 text-center">
          <p className="text-sm text-mute">Nothing matches that yet. Try another search or topic.</p>
          <button
            type="button"
            onClick={() => {
              setQ("");
              setCat("All");
              setKind("all");
            }}
            className="btn btn-ghost mt-4"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
