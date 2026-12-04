import { CodeCell, FirmLogo, RatingStars, discountOf } from "@/components/shared/FirmBits";
import { TrustpilotScore } from "@/components/shared/TrustpilotScore";
import { useEffect, useMemo, useState } from "react";
import { ExternalLink, Info } from "lucide-react";
import { Link } from "@tanstack/react-router";
import type { FirmDetail } from "@/lib/firm-detail-data";
import { VerifiedReviews } from "@/components/firm/VerifiedReviews";
import type { FirmReviewEntry } from "@/lib/firms.functions";

/*
 * Firm page shows ONLY checked data: Trustpilot score (linked + dated), max accounts,
 * platforms and promo codes. Evaluation rules, pricing, payouts, pros/cons and verdicts were
 * removed (Dec 2026) because they were template text, not taken from the firms' own sites.
 * Visitors are sent to the firm's official website for current rules and pricing.
 */

const sections = [
  { id: "key-facts", label: "Key Facts" },
  { id: "rules-pricing", label: "Rules & Pricing" },
  { id: "reviews", label: "Trader Reviews" },
  { id: "alternatives", label: "Alternatives" },
];

function FirmLogoBlock({ name }: { name: string }) {
  const initials = name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div className="h-12 w-12 rounded-lg bg-[#1f1f1f] border border-[#2a2a2a] flex items-center justify-center font-display font-bold text-sm">
      {initials}
    </div>
  );
}

function logoFor(url: string) {
  try {
    const host = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return "";
  }
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="font-display font-bold text-3xl md:text-4xl gradient-underline scroll-mt-32">
      {children}
    </h2>
  );
}

function AffiliateNote() {
  return (
    <p className="text-xs text-[#666] mt-3">
      Affiliate link: we may earn a commission at no extra cost to you.{" "}
      <Link to="/affiliate-disclaimer" className="underline hover:text-white">Learn more</Link>
    </p>
  );
}

function PageHeader({ firm }: { firm: FirmDetail }) {
  return (
    <section className="relative pt-28 pb-12 overflow-hidden border-b border-[#222]">
      <div className="hero-bloom opacity-40" />
      <div className="grid-lines" />
      <div className="relative max-w-7xl mx-auto px-6">
        <nav className="text-xs text-[#888] mb-8" aria-label="Breadcrumb">
          <a href="/" className="hover:text-white">Home</a>
          <span className="mx-2 text-[#444]">/</span>
          <a href="/reviews" className="hover:text-white">Reviews</a>
          <span className="mx-2 text-[#444]">/</span>
          <span className="text-white/80">{firm.name}</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-center gap-8">
          <FirmLogo firm={{ name: firm.name, logo: logoFor(firm.affiliateUrl) }} size={80} />
          <div className="flex-1">
            <h1 className="font-display font-bold text-4xl md:text-5xl">{firm.name}</h1>
            <div className="flex items-center gap-3 mt-3 flex-wrap">
              <RatingStars firm={firm} />
            </div>
            {firm.promoCodes.length > 0 && (
              <div className="mt-4 flex items-center gap-3 flex-wrap">
                <span className="text-sm font-semibold">{discountOf(firm.promoCodes)}</span>
                <CodeCell codes={firm.promoCodes} />
              </div>
            )}

            <div className="flex flex-wrap gap-3 mt-6">
              <a href={firm.affiliateUrl} target="_blank" rel="sponsored noopener" className="btn-gradient">
                Visit {firm.name} <ExternalLink size={14} />
              </a>
              {firm.trustpilotUrl && (
                <a
                  href={firm.trustpilotUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost border border-[#333] text-sm"
                >
                  View on Trustpilot <ExternalLink size={13} />
                </a>
              )}
            </div>
            <AffiliateNote />
          </div>
        </div>
      </div>
    </section>
  );
}

function KeyFacts({ firm }: { firm: FirmDetail }) {
  const items = [
    {
      label: "Trustpilot",
      value: <TrustpilotScore score={firm.trustpilotScore} url={firm.trustpilotUrl} updatedAt={firm.trustpilotUpdatedAt} />,
    },
    { label: "Max Funded Accounts", value: firm.maxAccounts == null ? "—" : String(firm.maxAccounts) },
    { label: "Discount", value: firm.promoCodes.length ? discountOf(firm.promoCodes) : "—" },
  ];
  return (
    <section className="space-y-6">
      <SectionHeading id="key-facts">Key Facts</SectionHeading>
      <div className="grid sm:grid-cols-3 gap-4">
        {items.map((s) => (
          <div key={s.label} className="card-surface p-5">
            <div className="text-[11px] uppercase tracking-wider text-[#888] mb-2">{s.label}</div>
            <div className="font-display font-bold text-xl text-white">{s.value}</div>
          </div>
        ))}
      </div>

      {firm.platforms.length > 0 && (
        <div className="card-surface p-6">
          <div className="text-[11px] uppercase tracking-wider text-[#888] mb-3">Trading Platforms</div>
          <div className="flex flex-wrap gap-2">
            {firm.platforms.map((p) => (
              <span key={p} className="text-sm px-4 py-2 rounded-lg bg-[#1f1f1f] border border-[#2a2a2a] text-white/90 font-medium">{p}</span>
            ))}
          </div>
        </div>
      )}

      {firm.promoCodes.length > 0 && (
        <div className="card-surface p-6">
          <div className="text-[11px] uppercase tracking-wider text-[#888] mb-3">
            Discount {firm.promoCodes.length > 1 ? "Codes" : "Code"}
          </div>
          <CodeCell codes={firm.promoCodes} />
          <p className="text-xs text-[#666] mt-3">Codes are set by the firm and can change or expire. Check the final price at checkout.</p>
        </div>
      )}
    </section>
  );
}

function RulesAndPricing({ firm }: { firm: FirmDetail }) {
  return (
    <section className="space-y-6">
      <SectionHeading id="rules-pricing">Rules &amp; Pricing</SectionHeading>
      <div className="card-surface p-7 md:p-8">
        <div className="flex gap-4">
          <span className="h-10 w-10 shrink-0 rounded-full bg-[#7c3aed]/15 text-[#c4a8ff] flex items-center justify-center">
            <Info size={18} />
          </span>
          <div className="space-y-3 text-[#bbb] leading-relaxed">
            <p>
              Prop firms change their evaluation rules, drawdown limits, account prices and payout terms often. To make
              sure you see the current version, check them directly on {firm.name}&apos;s official website before you buy.
            </p>
            <p className="text-sm text-[#888]">
              Look for: profit target, daily loss and max drawdown rules, minimum trading days, consistency rules,
              account prices and the payout schedule.
            </p>
          </div>
        </div>
        <div className="mt-6">
          <a href={firm.affiliateUrl} target="_blank" rel="sponsored noopener" className="btn-gradient">
            See current rules on {firm.name} <ExternalLink size={14} />
          </a>
          <AffiliateNote />
        </div>
      </div>
    </section>
  );
}

function Alternatives({ firm }: { firm: FirmDetail }) {
  if (!firm.alternatives.length) return null;
  return (
    <section className="space-y-6">
      <SectionHeading id="alternatives">Compare Alternatives</SectionHeading>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {firm.alternatives.map((a) => (
          <div key={a.slug} className="card-surface p-5">
            <FirmLogoBlock name={a.name} />
            <div className="font-display font-bold text-lg mt-4">{a.name}</div>
            <div className="mt-1">
              <TrustpilotScore score={a.trustpilotScore} showUpdated={false} />
            </div>
            <Link to="/reviews/$slug" params={{ slug: a.slug }} className="btn-ghost w-full mt-4 text-sm py-2.5 block text-center">View Firm</Link>
          </div>
        ))}
      </div>
      <div className="text-center pt-2">
        <Link to="/compare" className="text-sm font-semibold text-[#c4a8ff] hover:text-white">View Full Comparison →</Link>
      </div>
    </section>
  );
}

function Sidebar({ firm }: { firm: FirmDetail }) {
  const [activeId, setActiveId] = useState(sections[0].id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActiveId(e.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <aside className="hidden lg:flex flex-col gap-6 w-[320px] shrink-0 sticky top-24 self-start max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
      <div className="card-surface p-6">
        <div className="flex items-center gap-4">
          <FirmLogo firm={{ name: firm.name, logo: logoFor(firm.affiliateUrl) }} size={48} />
          <div>
            <div className="font-display font-bold text-base">{firm.name}</div>
            <RatingStars firm={firm} />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mt-5 py-4 border-y border-[#222]">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#888]">Max Accounts</div>
            <div className="font-display font-semibold text-sm">{firm.maxAccounts ?? "—"}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-[#888]">Discount</div>
            <div className="font-display font-semibold text-sm">{firm.promoCodes.length ? discountOf(firm.promoCodes) : "—"}</div>
          </div>
        </div>
        <a href={firm.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-gradient w-full mt-5 text-sm py-2.5">Visit {firm.name}</a>
        <a href="#reviews" className="btn-ghost w-full mt-2 text-sm py-2.5">Read Trader Reviews</a>

        {firm.promoCodes.length > 0 && (
          <div className="mt-5 pt-5 border-t border-[#222]">
            <div className="text-[10px] uppercase tracking-wider text-[#888] mb-2">Promo {firm.promoCodes.length > 1 ? "Codes" : "Code"}</div>
            <CodeCell codes={firm.promoCodes} />
          </div>
        )}
      </div>

      <div className="card-surface p-6">
        <div className="text-xs uppercase tracking-wider text-[#888] font-semibold mb-4">On This Page</div>
        <ul className="space-y-1.5">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`block text-sm py-1.5 px-3 rounded-md transition ${
                  activeId === s.id ? "text-white bg-[#7c3aed]/15 border-l-2 border-[#7c3aed]" : "text-[#888] hover:text-white"
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

function MobileStickyCTA({ firm }: { firm: FirmDetail }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  if (!show) return null;
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#141414]/95 backdrop-blur-md border-t border-[#222] animate-fade-in">
      <div className="px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <div className="font-display font-semibold text-sm truncate">{firm.name}</div>
          <div className="flex items-center gap-1">
            <TrustpilotScore score={firm.trustpilotScore} showUpdated={false} />
          </div>
        </div>
        <a href={firm.affiliateUrl} target="_blank" rel="noopener noreferrer sponsored" className="btn-gradient text-sm py-2.5">Visit Firm</a>
      </div>
    </div>
  );
}

export function FirmReview({
  firm,
  reviews,
  averageRating,
  reviewCount,
}: {
  firm: FirmDetail;
  reviews: FirmReviewEntry[];
  averageRating: number;
  reviewCount: number;
}) {
  const memoFirm = useMemo(() => firm, [firm]);
  return (
    <>
      <PageHeader firm={memoFirm} />

      <div className="max-w-7xl mx-auto px-6 mt-16 pb-16 flex gap-10">
        <div className="flex-1 min-w-0 space-y-16">
          <KeyFacts firm={memoFirm} />
          <RulesAndPricing firm={memoFirm} />
          <VerifiedReviews
            firmId={memoFirm.id}
            firmName={memoFirm.name}
            reviews={reviews}
            averageRating={averageRating}
            reviewCount={reviewCount}
          />
          <Alternatives firm={memoFirm} />
        </div>
        <Sidebar firm={memoFirm} />
      </div>

      <MobileStickyCTA firm={memoFirm} />
    </>
  );
}
