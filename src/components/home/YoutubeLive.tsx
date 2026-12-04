import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQuery } from "@tanstack/react-query";
import { Play, Youtube, Eye, CalendarDays } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";
import {
  listYoutubeVideos,
  YOUTUBE_CHANNEL_URL,
  YOUTUBE_UPLOADS_PLAYLIST,
  type YoutubeVideo,
} from "@/lib/youtube.functions";

const SUBSCRIBE_URL = `${YOUTUBE_CHANNEL_URL}?sub_confirmation=1`;

function fmtDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? ""
    : d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}

function fmtViews(n: number | null) {
  if (n == null) return "";
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, "")}M views`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, "")}K views`;
  return `${n} view${n === 1 ? "" : "s"}`;
}

/** Thumbnail first; the YouTube player only loads after a click (faster page, no cookies until then). */
function Player({ video }: { video: YoutubeVideo | null }) {
  const [playing, setPlaying] = useState<string | null>(null);
  const isPlaying = video ? playing === video.id : playing === "playlist";
  const src = video
    ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`
    : `https://www.youtube-nocookie.com/embed/videoseries?list=${YOUTUBE_UPLOADS_PLAYLIST}&autoplay=1&rel=0`;

  if (isPlaying) {
    return (
      <iframe
        key={src}
        src={src}
        title={video?.title ?? "Hanuman Trades latest videos"}
        className="absolute inset-0 h-full w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(video ? video.id : "playlist")}
      aria-label={video ? `Play: ${video.title}` : "Play latest videos"}
      className="absolute inset-0 z-10 flex items-center justify-center"
    >
      {video ? (
        <img
          src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
      ) : (
        <>
          <span className="absolute inset-0 bg-[linear-gradient(135deg,#141414,#0a0a0a)]" />
          <span className="grid-lines-animated opacity-60" />
        </>
      )}
      <span className="relative h-[74px] w-[74px] rounded-full bg-[#ff0033] flex items-center justify-center shadow-[0_16px_50px_-10px_rgba(255,0,51,0.75)] transition-transform duration-300 group-hover:scale-110">
        <Play size={28} className="text-white fill-white ml-1" />
      </span>
    </button>
  );
}

export function YoutubeLive() {
  const ref = useReveal<HTMLDivElement>();
  const fetchVideos = useServerFn(listYoutubeVideos);
  const { data: videos = [], isPending } = useQuery({
    queryKey: ["youtube-latest"],
    queryFn: () => fetchVideos(),
    staleTime: 30 * 60 * 1000,
  });

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const current = videos.find((v) => v.id === selectedId) ?? videos[0] ?? null;
  const others = videos.filter((v) => v.id !== current?.id).slice(0, 3);

  return (
    <section className="pb-16" aria-label="Hanuman Trades on YouTube">
      <div ref={ref} className="reveal max-w-7xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-2xl border border-[#222] bg-[#0d0d0d]">
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(70%_60%_at_15%_0%,rgba(255,0,51,0.16),transparent_70%),radial-gradient(60%_60%_at_85%_100%,rgba(124,58,237,0.18),transparent_75%)]" />

          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr]">
            {/* Player */}
            <div className="relative aspect-video lg:aspect-auto lg:min-h-[380px] group border-b lg:border-b-0 lg:border-r border-[#1e1e1e] overflow-hidden bg-black">
              <Player key={current?.id ?? "playlist"} video={current} />
              {current && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 p-5 bg-[linear-gradient(to_top,#080808,transparent)]">
                  <p className="font-display font-semibold text-lg line-clamp-2">{current.title}</p>
                  <p className="mt-1 text-xs text-[#aaa] flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays size={12} /> {fmtDate(current.published)}</span>
                    {current.views != null && (
                      <span className="inline-flex items-center gap-1.5"><Eye size={12} /> {fmtViews(current.views)}</span>
                    )}
                  </p>
                </div>
              )}
            </div>

            {/* Side panel */}
            <div className="relative p-7 md:p-9 flex flex-col">
              <span className="inline-flex self-start items-center gap-2 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-[#ff3b5c]/12 border border-[#ff3b5c]/35 text-[#ff8a9d]">
                <Youtube size={13} /> Hanuman Trades
              </span>
              <h2 className="mt-5 font-display font-bold text-3xl md:text-4xl leading-tight">
                Latest from <span className="text-gradient">Hanuman Trades</span>
              </h2>
              <p className="mt-3 text-[#888] leading-relaxed">
                Futures trading videos from Ashley on the Hanuman Trades YouTube channel.
              </p>

              {isPending ? (
                <ul className="mt-6 space-y-2.5" aria-hidden="true">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="h-[52px] rounded-lg border border-[#1e1e1e] bg-[#121212] animate-pulse" />
                  ))}
                </ul>
              ) : others.length > 0 ? (
                <ul className="mt-6 space-y-2.5">
                  {others.map((v) => (
                    <li key={v.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(v.id)}
                        className="w-full flex items-center gap-3 rounded-lg border border-[#1e1e1e] bg-[#121212] px-3 py-2.5 text-left transition-colors hover:border-[#ff0033]/40"
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          className="h-9 w-16 shrink-0 rounded object-cover"
                        />
                        <span className="text-sm text-white/85 flex-1 line-clamp-2">{v.title}</span>
                        <span className="font-mono text-[11px] text-[#666] shrink-0">{fmtDate(v.published)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : null}

              <div className="mt-auto pt-7 flex flex-col gap-2.5">
                <a
                  href={SUBSCRIBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-white bg-[#ff0033] hover:bg-[#d4002a] transition-colors"
                >
                  <Youtube size={18} /> Subscribe on YouTube
                </a>
                <a
                  href={`${YOUTUBE_CHANNEL_URL}/videos`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-center text-xs text-[#888] hover:text-white transition-colors"
                >
                  View all videos →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
