import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, LegalList } from "@/components/legal/LegalPage";

const description = "Important risks of futures trading and prop firm evaluations. Nothing on Trading With Prop Firms is financial advice.";

export const Route = createFileRoute("/risk-disclosure")({
  head: () => ({
    meta: [
      { title: "Risk Disclosure — Trading With Prop Firms" },
      { name: "description", content: description },
      { property: "og:title", content: "Risk Disclosure — Trading With Prop Firms" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RiskDisclosure,
});

function RiskDisclosure() {
  return (
    <LegalPage
      title="Risk Disclosure"
      intro={
        <p>
          Trading futures and other leveraged products involves substantial risk of loss and is not suitable for every
          investor. Please read this page before acting on anything you find on TradingWithPropFirms.com.
        </p>
      }
    >
      <LegalSection title="Not financial advice">
        <p>
          Everything on this site, including firm comparisons, discount codes, news, the market sessions clock, the
          position size and P&amp;L calculator and any videos or articles, is general information for educational
          purposes only. It is not financial, investment, tax or legal advice, and it does not take into account your
          personal situation, goals or experience. We are not a broker, financial adviser or prop firm.
        </p>
        <p>Consider getting advice from a licensed professional before making trading decisions.</p>
      </LegalSection>

      <LegalSection title="General advice warning (Australia)">
        <p>
          Any information on this site is general in nature and has been prepared without considering your objectives,
          financial situation or needs. Before acting on it, consider whether it is appropriate for you and read any
          relevant disclosure documents, terms and target market information provided by the firm or product issuer.
          We do not hold an Australian Financial Services Licence and do not provide personal financial advice.
        </p>
      </LegalSection>

      <LegalSection title="Risks of futures trading">
        <LegalList
          items={[
            "Futures are leveraged. A small price move can cause a large loss, and losses can happen very quickly.",
            "In a personal trading account you can lose more than you deposit.",
            "Fast markets, news events, gaps and low liquidity can cause slippage, so orders may fill at worse prices than expected.",
            "Only trade with money you can afford to lose.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Risks of prop firm evaluations">
        <LegalList
          items={[
            "Evaluation and activation fees are payments for a service. Most traders do not pass evaluations, and fees are often non-refundable once an account has been used.",
            "Many prop firm \"funded\" accounts are simulated accounts. Payouts depend on the firm's own rules and its decision to pay.",
            "Prop firms can change their rules, prices, payout terms and eligibility at any time, and can close accounts that they believe broke their rules.",
            "Prop firms are generally not regulated in the same way as brokers or banks. If a firm stops trading or refuses a payout, you may have limited protection.",
            "Read each firm's full terms, rules and refund policy on its own website before you pay.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Accuracy of information">
        <p>
          We work to keep firm details, prices, discount codes and Trustpilot scores accurate, but they change often and
          may be out of date or contain errors. Always confirm the current details on the firm's own website before
          buying. The firm's website and terms take priority over anything shown here.
        </p>
      </LegalSection>

      <LegalSection title="Market data and tools">
        <LegalList
          items={[
            "Market data on this site may be delayed. Some prices are shown using ETF proxies (labelled \"Proxy\") rather than live futures prices.",
            "Market session times are based on standard exchange hours and may not reflect holidays or early closes.",
            "The position size and P&L calculator gives estimates only. It does not include commissions, exchange or NFA fees, slippage or the specific rules of your firm or broker.",
            "Do not rely on these tools as the only basis for a trading decision.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Hypothetical and past results">
        <p>
          Hypothetical, simulated or example results have limitations and do not represent actual trading. Past
          performance, whether ours, a firm's or another trader's, is not a reliable indicator of future results. Any
          payout figures or trader stories mentioned on this site are not typical and are not a promise of what you will
          earn.
        </p>
      </LegalSection>

      <LegalSection title="Your responsibility">
        <p>
          You are responsible for your own trading decisions and for checking that trading and using prop firms is
          legal where you live. See also our{" "}
          <Link to="/affiliate-disclaimer" className="text-primary hover:underline">Affiliate Disclaimer</Link> and{" "}
          <Link to="/terms" className="text-primary hover:underline">Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
