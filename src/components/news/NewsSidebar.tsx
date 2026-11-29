import { trendingNews, marketSnapshot } from "@/lib/news-data";

export function NewsSidebar() {
  return (
    <aside className="flex flex-col gap-6 lg:sticky lg:top-20 lg:self-start">
      <div className="rounded-xl border border-[#222] bg-[#141414] p-5">
        <h3 className="mb-4 flex items-center gap-2 font-display text-lg font-bold text-white">
          <span>🔥</span> Trending Now
        </h3>
        <ol className="space-y-3">
          {trendingNews.map((t, i) => (
            <li key={t.title} className="flex gap-3">
              <span className="bg-gradient-to-r from-[#7C3AED] to-[#EC4899] bg-clip-text font-display text-2xl font-bold leading-none text-transparent">
                {i + 1}
              </span>
              <div className="flex-1">
                <p className="line-clamp-2 text-sm font-medium text-white">{t.title}</p>
                <div className="mt-1 flex items-center gap-2 text-xs">
                  <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-purple-300">{t.category}</span>
                  <span className="text-muted-foreground">{t.reads}</span>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-xl border border-[#222] bg-[#141414] p-5">
        <h3 className="mb-4 font-display text-lg font-bold text-white">Quick Market Snapshot</h3>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {marketSnapshot.map((m) => (
            <div key={m.ticker} className="flex items-center justify-between rounded-lg border border-[#1f1f1f] bg-[#0c0c0c] px-3 py-2">
              <span className="font-display font-bold text-white">{m.ticker}</span>
              <span className="font-mono text-sm text-muted-foreground">{m.price}</span>
              <span className={"font-mono text-xs font-semibold " + (m.up ? "text-emerald-400" : "text-red-400")}>
                {m.change} {m.up ? "▲" : "▼"}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-muted-foreground">Data for reference only. Not financial advice.</p>
      </div>
    </aside>
  );
}
