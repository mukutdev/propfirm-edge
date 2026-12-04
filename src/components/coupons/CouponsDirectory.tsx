import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Search, Clipboard, MousePointerClick, Tag, LayoutGrid, List, ChevronDown, ExternalLink } from "lucide-react";
import { listCoupons, type CouponRow } from "@/lib/coupons.functions";
import { CopyCodeButton } from "./CopyCodeButton";
import { FirmLogo as SharedFirmLogo } from "@/components/shared/FirmBits";
import { Button } from "@/components/ui/button";

type Filter = "All Deals" | "Percentage Off" | "Free Trial" | "Special Offer" | "Futures Only";
const filters: Filter[] = ["All Deals", "Percentage Off", "Free Trial", "Special Offer", "Futures Only"];

const filterToDealType: Record<string, CouponRow["dealType"] | undefined> = {
  "Percentage Off": "percentage",
  "Free Trial": "free_trial",
  "Special Offer": "special",
};

function isExpired(row: CouponRow) {
  if (!row.expiry) return false;
  const end = new Date(`${row.expiry}T23:59:59`).getTime();
  return end < Date.now();
}

function isExpiringSoon(row: CouponRow) {
  if (!row.expiry) return false;
  const end = new Date(`${row.expiry}T23:59:59`).getTime();
  const diff = end - Date.now();
  return diff > 0 && diff < 14 * 24 * 60 * 60 * 1000;
}

function expiryLabel(row: CouponRow) {
  if (!row.expiry) return "No set expiry";
  return new Date(`${row.expiry}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function discountLabel(row: CouponRow) {
  const label = row.codes[0]?.discountLabel;
  if (label) return label.toUpperCase();
  if (row.dealType === "free_trial") return "FREE TRIAL";
  if (row.dealType === "special") return row.discount > 0 ? `${row.discount}% + PERKS` : "SPECIAL OFFER";
  return `${row.discount}% OFF`;
}

function headlineFor(row: CouponRow) {
  if (row.dealType === "free_trial") return `Test ${row.name}'s evaluation free before you fund`;
  if (row.dealType === "special") return `${row.codes[0]?.discountLabel || "Special offer"} on ${row.name}`;
  return `${row.discount}% off every ${row.name} evaluation`;
}

function descriptionFor(row: CouponRow) {
  if (row.dealType === "free_trial") return `Run the ${row.name} eval on live data with no upfront fee — same drawdown rules, same payout path.`;
  if (row.dealType === "special") return `Enter the code at checkout on ${row.name}'s site to get their current best deal.`;
  return `Applies to all account sizes at checkout — cuts your monthly eval fee from ${row.challengeFee || "list price"} down before your first trade.`;
}

function FirmLogo({ row }: { row: CouponRow }) {
  return (
    <div className="flex items-center gap-4 min-w-0">
      <SharedFirmLogo firm={{ name: row.name, logo: row.logo || "" }} size={64} />
      <div className="min-w-0">
        <h3 className="font-display font-bold text-lg leading-snug">{row.name}</h3>
        <span className="text-xs text-muted-foreground">Futures funding</span>
      </div>
    </div>
  );
}

function CouponCard({ row }: { row: CouponRow }) {
  const expired = isExpired(row);

  return (
    <article className={`rounded-lg border border-border bg-card transition-colors hover:border-primary/60 flex flex-col overflow-hidden ${expired ? "opacity-60 saturate-50" : ""} relative`}>
      <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-surface-2">
        <span className="font-display font-bold text-2xl text-secondary">{discountLabel(row)}</span>
        {isExpiringSoon(row) && !expired && (
          <span className="text-[10px] uppercase tracking-normal px-2 py-0.5 rounded-full bg-secondary/10 text-secondary font-semibold">Ending Soon</span>
        )}
      </div>

      <div className="p-6 flex flex-col gap-4 flex-1">
        <FirmLogo row={row} />
        <div>
          <div className="font-display font-semibold text-sm mt-1">{headlineFor(row)}</div>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed line-clamp-2">{descriptionFor(row)}</p>
        </div>

        {row.codes.map((c) => (
          <div key={c.code} className="flex items-center gap-2 border border-dashed border-primary/50 rounded-lg px-3 py-2 bg-background">
            <div className="flex-1 min-w-0">
              <code className="block font-mono font-bold text-sm text-foreground truncate">{c.code}</code>
              <span className="block text-[10px] text-muted-foreground">{c.discountLabel}{c.accountType ? ` · ${c.accountType}` : ""}</span>
            </div>
            <CopyCodeButton code={c.code} />
          </div>
        ))}

        <div className="flex items-center justify-between text-xs">
          <span className={isExpiringSoon(row) ? "text-secondary animate-pulse" : "text-muted-foreground"}>
            ⏳ {row.expiry ? `Expires ${expiryLabel(row)}` : "No set expiry"}
          </span>
          {row.trustpilotUrl ? (
            <a href={row.trustpilotUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:text-foreground font-semibold">Trustpilot reviews ↗</a>
          ) : (
            <a href={`/reviews/${row.slug}`} className="text-primary hover:text-foreground font-semibold">View firm →</a>
          )}
        </div>

        <a
          href={row.affiliateUrl || "#"}
          target="_blank"
          rel="nofollow sponsored noopener"
          className="btn-gradient w-full text-sm py-2.5 mt-auto"
        >
          Get This Deal
        </a>
      </div>

      {expired && (
        <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center gap-2 text-center px-6">
          <div className="font-display font-bold text-lg">This code has expired</div>
          <a href={`/reviews/${row.slug}`} className="text-sm text-primary hover:text-foreground">See current {row.name} terms →</a>
        </div>
      )}
    </article>
  );
}

function FeaturedDeal({ row }: { row: CouponRow }) {
  return (
    <section className="max-w-7xl mx-auto px-6 mt-8">
      <article className="relative overflow-hidden rounded-lg border border-primary/40 bg-card p-6 md:p-8">
        <div className="flex items-center gap-2 text-xs font-semibold text-secondary mb-6">
          <Tag size={14} /> Biggest Live Discount
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="flex items-center gap-5 min-w-0">
            <SharedFirmLogo firm={{ name: row.name, logo: row.logo || "" }} size={80} />
            <div className="min-w-0">
              <p className="text-sm text-muted-foreground mb-1">{row.name}</p>
              <h2 className="font-display font-bold text-3xl md:text-4xl leading-tight">
                <span className="text-secondary">{discountLabel(row)}</span> evaluations
              </h2>
              <p className="text-sm text-muted-foreground mt-2">{row.expiry ? `Expires ${expiryLabel(row)}` : "No set expiry"}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3 lg:w-80">
            <div className="flex items-center justify-between gap-3 border border-dashed border-primary/50 rounded-lg px-4 py-3 bg-background">
              <code className="font-mono font-bold text-lg text-foreground">{row.code}</code>
              <CopyCodeButton code={row.code} />
            </div>
            <Button asChild className="btn-gradient h-11 w-full rounded-full">
              <a href={row.affiliateUrl || "#"} target="_blank" rel="nofollow sponsored noopener">
                Get This Deal <ExternalLink size={14} />
              </a>
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-6 pt-4 border-t border-border">
          Affiliate link — we may earn a commission at no cost to you.
        </p>
      </article>
    </section>
  );
}

function HowToUse() {
  const steps = [
    { n: 1, icon: Clipboard, title: "Copy the code", desc: "Tap copy on any card — the code is pulled live from our deal database." },
    { n: 2, icon: MousePointerClick, title: "Open the firm", desc: "Click through on our link so the discount is tracked to your checkout." },
    { n: 3, icon: Tag, title: "Paste before payment", desc: "Apply it on the evaluation checkout page — the eval fee drops instantly." },
  ];
  return (
    <section className="max-w-7xl mx-auto px-6 mt-14">
      <div className="py-8 border-y border-border">
        <h2 className="font-display font-bold text-2xl md:text-3xl text-center">How To Use A Code</h2>
        <div className="grid sm:grid-cols-3 gap-6 mt-8">
          {steps.map((s) => (
            <div key={s.n} className="text-center">
              <div className="h-12 w-12 mx-auto rounded-full bg-gradient-brand flex items-center justify-center font-display font-bold text-foreground">
                {s.n}
              </div>
              <div className="mt-4 flex items-center justify-center gap-2">
                <s.icon size={16} className="text-primary" />
                <span className="font-display font-semibold text-base">{s.title}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AllDealsTable({ list }: { list: CouponRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[720px] text-sm">
        <thead>
          <tr className="bg-surface-2 text-muted-foreground">
            {["Firm", "Discount", "Code", "Valid Until", "Action"].map((h) => (
              <th key={h} className="text-left font-display font-semibold px-5 py-4 text-xs uppercase tracking-normal">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {list.map((c) => (
            <tr key={c.id} className="bg-card border-b border-border last:border-b-0">
              <td className="px-5 py-5 font-semibold"><div className="flex items-center gap-3"><SharedFirmLogo firm={{ name: c.name, logo: c.logo || "" }} size={48} /><span>{c.name}</span></div></td>
              <td className="px-5 py-4 text-secondary font-semibold">{discountLabel(c)}</td>
              <td className="px-5 py-4">
                <div className="flex flex-col gap-2">
                  {c.codes.map((pc) => (
                    <div key={pc.code} className="flex items-center gap-2">
                      <code className="font-mono text-xs px-2 py-1 rounded bg-background border border-dashed border-primary/50 text-foreground">{pc.code}</code>
                      {pc.accountType && <span className="text-[10px] text-muted-foreground">{pc.accountType}</span>}
                      <CopyCodeButton code={pc.code} />
                    </div>
                  ))}
                </div>
              </td>
              <td className="px-5 py-4 text-muted-foreground">{expiryLabel(c)}</td>
              <td className="px-5 py-4">
                <a href={c.affiliateUrl || "#"} target="_blank" rel="nofollow sponsored noopener" className="btn-gradient text-xs py-2 px-3.5">Get Deal</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CouponsDirectory() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("All Deals");
  const [view, setView] = useState<"card" | "table">("card");
  const [showExpired, setShowExpired] = useState(false);

  const fetchCoupons = useServerFn(listCoupons);
  const { data: rows = [], isLoading } = useQuery({
    queryKey: ["coupons"],
    queryFn: () => fetchCoupons(),
  });

  const live = useMemo(() => rows.filter((r) => !isExpired(r)), [rows]);
  const expiredDeals = useMemo(() => rows.filter((r) => isExpired(r)), [rows]);
  const featured = live[0];

  const active = useMemo(() => {
    return live
      .filter((r) => r.id !== featured?.id)
      .filter((r) => r.name.toLowerCase().includes(search.trim().toLowerCase()))
      .filter((r) => {
        if (filter === "All Deals") return true;
        if (filter === "Futures Only") return r.assets.length === 1 && r.assets[0] === "Futures";
        return r.dealType === filterToDealType[filter];
      });
  }, [live, featured, search, filter]);

  return (
    <>
      {/* Live counter strip */}
      <div className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-2">
            🔥 <span className="text-foreground font-semibold">{live.length} live codes</span> verified right now
          </span>
          <span>
            {live.filter((r) => isExpiringSoon(r)).length} ending within 14 days
          </span>
          <span>Dead codes auto-move to the expired list</span>
        </div>
      </div>

      {isLoading && (
        <div className="max-w-7xl mx-auto px-6 mt-10 text-sm text-muted-foreground">Loading live codes…</div>
      )}

      {featured && <FeaturedDeal row={featured} />}

      {/* Search & filter */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <h2 className="font-display font-bold text-2xl mb-6">More firm discounts</h2>
        <div className="flex flex-col xl:flex-row gap-4 xl:items-center border-b border-border pb-5">
          <div className="relative flex-1 max-w-md">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search prop firms..."
              className="w-full bg-card border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 snap-x flex-1">
            {filters.map((f) => (
              <Button
                variant="ghost"
                size="sm"
                aria-pressed={filter === f}
                key={f}
                onClick={() => setFilter(f)}
                className={`shrink-0 snap-start px-3.5 py-1.5 rounded-full text-xs font-medium transition ${
                  filter === f
                    ? "bg-gradient-brand text-foreground border border-transparent"
                    : "border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"
                }`}
              >{f}</Button>
            ))}
          </div>

          <div className="flex border border-border rounded-full overflow-hidden shrink-0">
            <Button variant="ghost" size="icon" onClick={() => setView("card")} aria-label="Card view" aria-pressed={view === "card"} title="Card view" className={`p-2.5 transition ${view === "card" ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:text-foreground"}`}><LayoutGrid size={14} /></Button>
            <Button variant="ghost" size="icon" onClick={() => setView("table")} aria-label="Table view" aria-pressed={view === "table"} title="Table view" className={`p-2.5 transition ${view === "table" ? "bg-primary/20 text-foreground" : "text-muted-foreground hover:text-foreground"}`}><List size={14} /></Button>
          </div>
        </div>

        <div className="mt-6">
          {active.length === 0 && !isLoading ? (
            <p className="text-sm text-muted-foreground">No live codes match that search or filter.</p>
          ) : view === "card" ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {active.map((c) => (
                <CouponCard key={c.id} row={c} />
              ))}
            </div>
          ) : (
            <AllDealsTable list={active} />
          )}
        </div>
      </section>

      <HowToUse />

      {/* Expired */}
      <section className="max-w-7xl mx-auto px-6 mt-14">
        <Button variant="ghost"
          onClick={() => setShowExpired((v) => !v)}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronDown size={16} className={`transition-transform ${showExpired ? "rotate-180" : ""}`} />
          {showExpired ? "Hide" : "Show"} Expired Deals ({expiredDeals.length})
        </Button>

        {showExpired && (
          <>
            <p className="text-xs text-muted-foreground mt-3">Past their end date — some firms still honour them at checkout, so it costs nothing to try.</p>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 mt-5">
              {expiredDeals.map((c) => (
                <CouponCard key={c.id} row={c} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
