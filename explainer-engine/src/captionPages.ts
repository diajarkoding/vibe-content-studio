import type { Caption } from "@remotion/captions";
import { zones } from "./theme/tokens";

export type CaptionToken = { text: string; startMs: number; endMs: number };
export type CaptionPage = { tokens: CaptionToken[]; startMs: number; endMs: number; visibleUntilMs: number };

const ENDS_PHRASE = /[.,?!;:…]$/;

/**
 * Potong caption jadi halaman pendek: maks `maxWords` kata / `maxChars` karakter,
 * pecah di tanda baca dan di jeda > `gapMs`. Teks di-trim (spasi awal token JSON dibuang),
 * jadi tidak ada spasi ganda. Halaman hilang `holdMs` setelah kata terakhir, bukan menunggu
 * halaman berikut, sehingga jeda audio nyata terlihat sebagai jeda caption.
 */
export const chunkCaptions = (captions: Caption[], rules = zones.caption): CaptionPage[] => {
  const tokens: CaptionToken[] = captions
    .map((c) => ({ text: c.text.trim(), startMs: c.startMs, endMs: c.endMs }))
    .filter((t) => t.text.length > 0)
    .sort((a, b) => a.startMs - b.startMs);

  const pages: CaptionPage[] = [];
  let cur: CaptionToken[] = [];
  const flush = () => {
    if (cur.length === 0) return;
    const last = cur[cur.length - 1];
    pages.push({ tokens: cur, startMs: cur[0].startMs, endMs: last.endMs, visibleUntilMs: last.endMs + rules.holdMs });
    cur = [];
  };

  for (const t of tokens) {
    const prev = cur[cur.length - 1];
    if (prev) {
      const chars = cur.reduce((a, x) => a + x.text.length, 0) + cur.length + t.text.length - 1;
      if (
        ENDS_PHRASE.test(prev.text) ||
        cur.length >= rules.maxWords ||
        chars > rules.maxChars ||
        t.startMs - prev.endMs > rules.gapMs
      ) {
        flush();
      }
    }
    cur.push(t);
  }
  flush();

  // jangan menimpa halaman berikutnya
  pages.forEach((p, i) => {
    const next = pages[i + 1];
    if (next) p.visibleUntilMs = Math.min(p.visibleUntilMs, next.startMs);
  });
  return pages;
};
