import { trendingNews } from "@/lib/news-data";
import { TradingViewWidget } from "@/components/home/TradingViewWidget";

/*
 * Live quotes via TradingView. Free widgets cannot show real-time CME futures
 * (exchange licensing), so these are real-time index CFD / spot prices that
 * track NQ, ES, GC and CL. They will differ slightly from the futures price.
 */
const SNAPSHOT_CONFIG = {
  width: "100%",
  height: 300,
  symbolsGroups: [
    {
      name: "Markets",
      symbols: [
        { name: "FOREXCOM:NSXUSD", displayName: "Nasdaq 100 (tracks NQ)" },
        { name: "FOREXCOM:SPXUSD", displayName: "S&P 500 (tracks ES)" },
        { name: "OANDA:XAUUSD", displayName: "Gold spot (tracks GC)" },
        { name: "TVC:USOIL", displayName: "WTI Crude (tracks CL)" },
      ],
    },
  ],
  showSymbolLogo: true,
  isTransparent: true,
  colorTheme: "dark",
  locale: "en",
};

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
        <TradingViewWidget type="market-quotes" config={SNAPSHOT_CONFIG} height={300} />
        <p className="mt-3 text-[11px] text-muted-foreground">Live index &amp; spot prices from TradingView. These track the futures but are not CME futures prices, so they will differ slightly. For reference only, not financial advice.</p>
      </div>
    </aside>
  );
}
