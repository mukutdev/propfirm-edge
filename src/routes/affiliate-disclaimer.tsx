import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, LegalList } from "@/components/legal/LegalPage";

const description = "How affiliate links and discount codes work on Trading With Prop Firms, and how we get paid.";

export const Route = createFileRoute("/affiliate-disclaimer")({
  head: () => ({
    meta: [
      { title: "Affiliate Disclaimer — Trading With Prop Firms" },
      { name: "description", content: description },
      { property: "og:title", content: "Affiliate Disclaimer — Trading With Prop Firms" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AffiliateDisclaimer,
});

function AffiliateDisclaimer() {
  return (
    <LegalPage
      title="Affiliate Disclaimer"
      intro={
        <p>
          TradingWithPropFirms.com is free to use. We keep it running through affiliate partnerships. In short: if you
          sign up with a prop firm through a link or discount code on this site, we may earn a commission. You never pay
          more because of it.
        </p>
      }
    >
      <LegalSection title="How affiliate links work">
        <p>
          Many of the "Visit" buttons, firm links and discount codes on this site are affiliate links or affiliate
          codes. When you use one and make a purchase, such as an evaluation or account, the prop firm may pay us a
          commission or referral fee.
        </p>
        <LegalList
          items={[
            "The price you pay is the same as, or lower than (when a discount code applies), the price you would pay without our link.",
            "We are paid by the prop firm, not by you.",
            "Some links and codes may not be affiliate links. We do not label each one individually, so assume any link to a prop firm could be one.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Ratings are not influenced by commissions">
        <p>
          We do not publish our own ratings of prop firms. The star ratings shown on this site come from each firm's
          public Trustpilot score, with a link to the firm's Trustpilot page and the date we last checked it. Scores on
          Trustpilot change over time, so the live score on Trustpilot may differ from what you see here.
        </p>
        <p>
          The order in which firms appear is based on those Trustpilot scores. It is not based on which firms pay us,
          or how much.
        </p>
      </LegalSection>

      <LegalSection title="Discount codes">
        <LegalList
          items={[
            "Discount codes and percentages are set by the prop firms and can change, expire or be withdrawn at any time without notice.",
            "We try to keep codes up to date, but we cannot guarantee that a code will work. Always check the final price at the firm's checkout before paying.",
            "Some codes may be general codes available to anyone rather than codes unique to this site.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Not every firm is listed">
        <p>
          This site does not cover every prop firm in the market. A firm being listed, or not listed, is not an
          endorsement or a criticism of it.
        </p>
      </LegalSection>

      <LegalSection title="Do your own research">
        <p>
          The information on this site is general information to help you compare offers. It is not financial advice.
          Read each firm's own rules, terms and refund policy before you buy, and read our{" "}
          <Link to="/risk-disclosure" className="text-primary hover:underline">Risk Disclosure</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
