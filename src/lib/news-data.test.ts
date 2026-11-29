import { describe, expect, it } from "vitest";
import { isPublishedInRange, liveNewsCategory } from "./news-data";

const now = new Date("2026-11-29T12:00:00Z");

describe("news publication-date filters", () => {
  it("This Week includes Monday and excludes the previous Sunday", () => {
    expect(isPublishedInRange("2026-11-23T00:00:00Z", "week", now)).toBe(true);
    expect(isPublishedInRange("2026-11-22T23:59:59Z", "week", now)).toBe(false);
  });

  it("This Month includes November and excludes October", () => {
    expect(isPublishedInRange("2026-11-01T00:00:00Z", "month", now)).toBe(true);
    expect(isPublishedInRange("2026-10-31T23:59:59Z", "month", now)).toBe(false);
  });

  it("All Time keeps old articles and excludes undated articles from recent ranges", () => {
    expect(isPublishedInRange("2026-06-04", "all", now)).toBe(true);
    expect(isPublishedInRange("", "week", now)).toBe(false);
  });
});

describe("live news categories", () => {
  it("routes futures, firm, economic, and stock headlines to their own categories", () => {
    expect(liveNewsCategory("Gold futures climb after settlement")).toBe("Futures");
    expect(liveNewsCategory("Tradeify changes funded trader payout rules")).toBe("Prop Firms");
    expect(liveNewsCategory("Federal Reserve holds interest rates steady")).toBe("Economic Events");
    expect(liveNewsCategory("Apple shares rise after earnings")).toBe("Stocks");
  });
});
