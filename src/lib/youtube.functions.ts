import { createServerFn } from "@tanstack/react-start";

/** Hanuman Trades with Ashley — https://www.youtube.com/@HanumanTrades */
export const YOUTUBE_CHANNEL_ID = "UCA3SOT38UO4iM7vTP5fLk1w";
export const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@HanumanTrades";
/** A channel's uploads playlist id is its channel id with "UC" swapped for "UU". */
export const YOUTUBE_UPLOADS_PLAYLIST = `UU${YOUTUBE_CHANNEL_ID.slice(2)}`;

export type YoutubeVideo = {
  id: string;
  title: string;
  published: string; // ISO date
  views: number | null;
};

function decodeEntities(s: string) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function pick(entry: string, re: RegExp) {
  return entry.match(re)?.[1]?.trim() ?? "";
}

/**
 * Latest uploads from the channel's public RSS feed (no API key needed).
 * Fetched server-side because YouTube's feed does not allow browser (CORS) requests.
 * Returns [] on any failure so the UI can fall back to the uploads playlist embed.
 */
export const listYoutubeVideos = createServerFn({ method: "GET" }).handler(async (): Promise<YoutubeVideo[]> => {
  try {
    const res = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; TradingWithPropFirms/1.0)" },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = xml.split("<entry>").slice(1);
    return entries
      .map((entry) => {
        const views = pick(entry, /<media:statistics[^>]*views="(\d+)"/);
        return {
          id: pick(entry, /<yt:videoId>([^<]+)<\/yt:videoId>/),
          title: decodeEntities(pick(entry, /<title>([^<]*)<\/title>/)),
          published: pick(entry, /<published>([^<]+)<\/published>/),
          views: views ? Number(views) : null,
        };
      })
      .filter((v) => /^[\w-]{11}$/.test(v.id) && v.title)
      .slice(0, 8);
  } catch {
    return [];
  }
});
