"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Chapter } from "@/lib/episodes";

// Kept local (not imported from lib/episodes) so the episode list isn't shipped to the browser.
const formatTime = (sec: number) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = String(sec % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${s}` : `${m}:${s}`;
};

// The YouTube embed (loaded on click, chapter jump, or ?t= deep link), the episode intro (children),
// then a clickable chapter list. Chapter URLs stay on-site (?t=seconds) for Google Key Moments.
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
  const [thumbSrc, setThumbSrc] = useState(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("t");
    if (!raw) return;
    const seconds = Number.parseInt(raw.replace(/s$/i, ""), 10);
    if (Number.isFinite(seconds) && seconds >= 0) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStart(seconds);
      setPlaying(true);
    }
  }, []);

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
              src={thumbSrc}
              alt={title}
              width={1280}
              height={720}
              fetchPriority="high"
              onError={() => {
                const fallback = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
                if (thumbSrc !== fallback) setThumbSrc(fallback);
              }}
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
                  href={`?t=${c.start}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setPlaying(true);
                    setStart(c.start);
                    const url = new URL(window.location.href);
                    url.searchParams.set("t", String(c.start));
                    window.history.replaceState(null, "", url.toString());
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
