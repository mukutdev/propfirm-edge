import { useMemo, useState } from "react";
import { BreakingTicker } from "./BreakingTicker";
import { CategoryFilter } from "./CategoryFilter";
import { FeaturedNews } from "./FeaturedNews";
import { TopStories } from "./TopStories";
import { LatestUpdates } from "./LatestUpdates";
import { PropFirmIndustry } from "./PropFirmIndustry";
import { EconCalendar } from "./EconCalendar";
import { NewsSidebar } from "./NewsSidebar";
import { LiveNewsFeed } from "./LiveNewsFeed";
import {
  featuredArticle,
  latestUpdates,
  propFirmNews,
  topStories,
  isPublishedInRange,
  type NewsCategory,
  type NewsRange,
} from "@/lib/news-data";

export function NewsPage() {
  const [active, setActive] = useState<"All" | NewsCategory>("All");
  const [range, setRange] = useState<NewsRange>("all");

  const filtered = useMemo(() => {
    const matches = (article: (typeof topStories)[number]) =>
      (active === "All" || article.category === active) && isPublishedInRange(article.date, range);

    return {
      featured: matches(featuredArticle) ? featuredArticle : null,
      top: topStories.filter(matches),
      latest: latestUpdates.filter(matches),
      propFirm: propFirmNews.filter(matches),
    };
  }, [active, range]);

  const hasCuratedResults = Boolean(
    filtered.featured || filtered.top.length || filtered.latest.length || filtered.propFirm.length,
  );

  return (
    <>
      <EconCalendar />
      <BreakingTicker />
      <CategoryFilter active={active} range={range} onChange={setActive} onRangeChange={setRange} />
      {filtered.featured && <FeaturedNews article={filtered.featured} />}
      <div className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <div className="flex flex-col gap-12">
            <LiveNewsFeed active={active} range={range} />
            {!hasCuratedResults && (
              <p role="status" className="rounded-xl border border-[#222] bg-[#141414] p-5 text-sm text-muted-foreground">
                No curated articles match this category and date range. Try All Time or another category.
              </p>
            )}
            {filtered.top.length > 0 && <TopStories articles={filtered.top} />}
            {filtered.latest.length > 0 && <LatestUpdates items={filtered.latest} />}
            {filtered.propFirm.length > 0 && <PropFirmIndustry articles={filtered.propFirm} />}
          </div>
          <NewsSidebar />
        </div>
      </div>
    </>
  );
}
