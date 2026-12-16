# Change log (manual edits outside Lovable)

Each entry lists the date, what changed and why. Before the first manual change, the
state was saved as the branch `backup-2026-12-04` (commit 80a213b). To undo everything since then:
`git revert <commit>` for one change, or reset `main` to that branch.

## 2026-12-04 — Remove per-firm market/instrument lists
Client request (Ashley): the instrument lists (NQ, ES, CL, GC…) were unverified and
made it look like those were the only markets each firm allows.
- `src/components/reviews/ReviewsDirectory.tsx`: removed the "Markets" row from review cards.
- `src/components/firm/FirmReview.tsx`: removed the "Instruments" stat tile and the
  "Supported Instruments" block; section renamed to "Trading Platforms"; stats grid set to 5 columns on desktop.
- Data in Supabase is untouched (instrument fields still exist, just not displayed).

## 2026-12-04 — Fix home page "Build Your Own Comparison" dropdowns
The firm dropdowns opened as a blank white list (white text on the browser's white menu),
used a hardcoded firm list, and the selection was lost when going to the Compare page.
- `src/components/home/MatchupBuilder.tsx`: dark dropdown menu (`colorScheme: dark`, dark option
  background); firms now come from live Supabase data (same as Compare), with real logos;
  a firm already picked is hidden from the other slots; "Build My Matchup" goes to
  `/compare?firms=<ids>#custom-compare`.
- `src/components/compare/CustomCompare.tsx`: reads `?firms=` on load, preselects those firms
  and builds the matchup automatically; its dropdowns also get the dark menu.

## 2026-12-04 — Full legal pages (replacing placeholders)
- `src/components/legal/LegalPage.tsx`: removed "Placeholder" label; added "Last updated" date,
  links between the four legal pages, section/list helpers and a contact line.
- `src/routes/affiliate-disclaimer.tsx`, `privacy.tsx`, `terms.tsx`, `risk-disclosure.tsx`: full text.
  Written to match how the site actually works (Trustpilot-only ratings, temporary codes,
  Supabase reviews, TradingView/YouTube/Google embeds). No governing-law/country clause —
  needs the owner's country/business details. Not reviewed by a lawyer.

## 2026-12-04 — Header "Live" badge follows CME futures hours
The header badge always showed a green "Live". It now shows "Futures Open" (green) or
"Futures Closed" (red), based on CME Globex hours: Sunday 6pm ET to Friday 5pm ET, closed
5–6pm ET daily Mon–Thu. Hover shows the reason/reopen time. Exchange holidays not included.
- `src/lib/sessions.ts`: new `cmeGlobexState()`.
- `src/components/shared/SessionStatus.tsx`: badge uses it.

## 2026-12-04 — Legal pages: Australian specifics (owner is in Australia)
- Risk Disclosure: general advice warning; states no AFSL / no personal advice.
- Privacy: overseas providers note; Australian Privacy Principles + OAIC complaint route.
- Terms: Australian Consumer Law carve-out; governed by Australian law.

## 2026-12-04 — Home page firm counts use the live number
"Why Trust Us" showed a hardcoded "11 Firms tested live" and the hero showed "12+ Firms Tracked".
Both now use the live count of active firms (same as the stats strip, currently 9).
"Firms tested live" relabelled "Prop firms compared" (owner doesn't rate/test firms herself).
- `src/components/home/WhyTrustUs.tsx`, `src/components/home/Hero.tsx`

## 2026-12-04 — Discord hidden (no Discord for now)
- `src/routes/index.tsx`: removed the Discord section from the home page
  (component `DiscordCTA.tsx` kept, just not used — re-add `<DiscordCTA />` to bring it back).
- `src/components/about/Founder.tsx`: social buttons without a real link (Discord, Twitter/X) are hidden.
- `src/components/home/ComingSoon.tsx`: removed Discord and Twitter/X links (they pointed to generic
  discord.com / twitter.com).

## 2026-12-04 — Home YouTube section shows real Hanuman Trades videos
All the old content was made up ("Live now", "1,284 watching", "Weekdays 9:15 ET", fake clip
titles, "Real accounts, real drawdown…"). Same design, now real data:
- `src/lib/youtube.functions.ts` (new): server function reads the channel's public RSS feed
  (channel UCA3SOT38UO4iM7vTP5fLk1w, @HanumanTrades), no API key. Returns latest uploads.
- `src/components/home/YoutubeLive.tsx`: latest video thumbnail + title/date/views; click plays it
  inline (youtube-nocookie). Next 3 videos listed on the right, click to switch. Subscribe button
  opens the subscribe prompt. If the feed fails, the player falls back to the channel uploads playlist.

## 2026-12-04 — Firm review pages: removed template content, verified data only
The rules table, pricing table, payout section, overview, pros/cons, "best for", verdict and
final recommendation were template text generated from a few fields (same numbers for every
firm, e.g. "6% profit target", "3% daily loss"; prices calculated from the monthly fee). Not
from the firms' websites. Removed.
- `src/components/firm/FirmReview.tsx`: rewritten. Shows header (logo, Trustpilot, codes, Visit,
  View on Trustpilot), Key Facts (Trustpilot, max funded accounts, discount, platforms, codes),
  Rules & Pricing card sending visitors to the firm's official site, trader reviews, alternatives
  (name + Trustpilot only). Affiliate note next to Visit buttons.
- `src/lib/firms.functions.ts` + `src/lib/firm-detail-data.ts`: page now also loads `max_accounts`.
- `src/routes/reviews.$slug.tsx`: page title/description no longer mention unverified drawdown/split/payout.
- The template builder in `firm-detail-data.ts` is untouched (no longer displayed).

## 2026-12-04 — "Read Review" buttons now open Trustpilot (new tab)
Owner's request: reviews should come from Trustpilot. Buttons renamed "Trustpilot Reviews ↗" and open
the firm's Trustpilot page in a new tab (site stays open behind it, so codes/Visit stay one click away).
If a firm has no Trustpilot URL, the button falls back to "View Firm" (firm page).
The firm name and logo on cards now link to the firm page (codes, key facts, official rules link).
- `src/components/reviews/ReviewsDirectory.tsx` (grid + list cards)
- `src/components/home/ComparisonTable.tsx` (home top-3 cards)
- `src/components/coupons/CouponsDirectory.tsx` + `src/lib/coupons.functions.ts` (loads trustpilot_url)

## 2026-12-12 — News "Quick Market Snapshot" is now live
The four prices (NQ 22,512.25 etc.) were hardcoded and never updated. Replaced with a TradingView
market-quotes widget (real-time ticking). Free widgets can't show CME futures (licensing), so it shows
FOREXCOM:NSXUSD (Nasdaq 100), FOREXCOM:SPXUSD (S&P 500), OANDA:XAUUSD (gold spot), TVC:USOIL (WTI),
labelled "tracks NQ/ES/GC/CL" with a note that they differ slightly from futures prices.
- `src/components/news/NewsSidebar.tsx`, `src/components/home/TradingViewWidget.tsx` (adds market-quotes type),
  `src/lib/news-data.ts` (removed hardcoded `marketSnapshot`).

## 2026-12-16 — Home hero market widget matches the News snapshot
Hero showed ETF proxies (QQQ/SPY/GLD/USO). Now uses the same symbols as the News "Quick Market Snapshot" (FOREXCOM:NSXUSD, FOREXCOM:SPXUSD, OANDA:XAUUSD, TVC:USOIL) with the same "tracks NQ/ES/GC/CL" labels and caption.
- `src/components/home/Hero.tsx`
