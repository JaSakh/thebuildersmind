"use client";

import { useRef, useState, type ReactNode } from "react";
import type { Chapter } from "@/lib/episodes";

// Kept local (not imported from lib/episodes) so the episode list isn't shipped to the browser.
const formatTime = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};
const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

// The YouTube embed (loaded on click or chapter jump), the episode intro (children),
// then a clickable chapter list. Chapter links also work without JavaScript (they open YouTube).
export default function EpisodePlayer({
  id,
  title,
  chapters,
  children,
}: {
  id: string;
  title: string;
  chapters: Chapter[];
  children?: ReactNode;
}) {
  const [playing, setPlaying] = useState(false);
  const [start, setStart] = useState<number | null>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const src =
    start === null
      ? `https://www.youtube-nocookie.com/embed/${id}?autoplay=1`
      : `https://www.youtube-nocookie.com/embed/${id}?start=${start}&autoplay=1`;

  return (
    <>
      <div
        ref={playerRef}
        className="relative aspect-video scroll-mt-32 overflow-hidden rounded-2xl border border-line bg-[#181716] shadow-sm"
      >
        {playing ? (
          <iframe
            key={src}
            className="h-full w-full"
            src={src}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group relative block h-full w-full cursor-pointer text-left"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt={title}
              width={480}
              height={360}
              fetchPriority="high"
              className="h-full w-full object-cover opacity-95 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
            />
            <span className="absolute inset-0 grid place-items-center bg-black/25 transition group-hover:bg-black/15">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white text-2xl text-brand shadow-lg transition duration-200 group-hover:scale-105">
                ▶
              </span>
            </span>
          </button>
        )}
      </div>

      {children}

      {chapters.length > 0 && (
        <div className="rounded-xl border border-line bg-panel/60 p-6">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-ink">Chapters</h2>
          <ol className="divide-y divide-line/70">
            {chapters.map((c) => (
              <li key={c.start}>
                <a
                  href={`${watchUrl(id)}&t=${c.start}s`}
                  onClick={(e) => {
                    e.preventDefault();
                    setPlaying(true);
                    setStart(c.start);
                    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                  className={`-mx-2 flex items-baseline gap-4 rounded-md px-2 py-2.5 text-sm transition hover:bg-white ${
                    start === c.start ? "bg-white font-medium text-ink" : "text-mute hover:text-ink"
                  }`}
                >
                  <span className="w-14 shrink-0 font-mono text-xs font-medium text-brand">{formatTime(c.start)}</span>
                  <span>{c.title}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </>
  );
}
