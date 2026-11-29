import { newsCategories, type NewsCategory, type NewsRange } from "@/lib/news-data";

type Props = {
  active: "All" | NewsCategory;
  range: NewsRange;
  onChange: (category: "All" | NewsCategory) => void;
  onRangeChange: (range: NewsRange) => void;
};

export function CategoryFilter({ active, range, onChange, onRangeChange }: Props) {
  return (
    <div className="sticky top-0 z-30 border-b border-[#222] bg-[#141414]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div aria-label="Filter news by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {newsCategories.map((category) => {
            const isActive = active === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => onChange(category)}
                className={
                  "shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 " +
                  (isActive
                    ? "bg-gradient-to-r from-[#7C3AED] to-[#EC4899] text-white shadow-[0_0_20px_-5px_rgba(124,58,237,0.6)]"
                    : "border border-[#2a2a2a] text-muted-foreground hover:border-purple-500/50 hover:text-white")
                }
              >
                {category}
              </button>
            );
          })}
        </div>
        <div aria-label="Filter news by publication date" className="inline-flex shrink-0 self-start rounded-full border border-[#2a2a2a] bg-[#0c0c0c] p-1 text-xs sm:self-auto">
          {(["week", "month", "all"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={range === option}
              onClick={() => onRangeChange(option)}
              className={
                "rounded-full px-3 py-1 transition " +
                (range === option ? "bg-white/15 font-semibold text-white ring-1 ring-white/15" : "text-muted-foreground hover:text-white")
              }
            >
              {option === "week" ? "This Week" : option === "month" ? "This Month" : "All Time"}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
