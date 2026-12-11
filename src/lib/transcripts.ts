import rawTranscripts from "./transcripts.json";

export type TranscriptSegment = {
  start: number; // seconds
  text: string;
};

const store = rawTranscripts as Record<string, TranscriptSegment[]>;

/** Returns timestamped transcript paragraphs for a YouTube video ID (server-only usage). */
export function getTranscript(videoId: string): TranscriptSegment[] {
  return store[videoId] ?? [];
}

/** Joins transcript segments into clean plain text for VideoObject.transcript JSON-LD. */
export function transcriptPlainText(videoId: string, maxChars = 12000): string | undefined {
  const segs = getTranscript(videoId);
  if (!segs.length) return undefined;
  const full = segs.map((s) => s.text.trim()).filter(Boolean).join("\n\n");
  if (!full) return undefined;
  return full.length <= maxChars ? full : `${full.slice(0, maxChars).trimEnd()}…`;
}
