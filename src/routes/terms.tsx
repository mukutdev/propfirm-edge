import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, LegalList, CONTACT_EMAIL } from "@/components/legal/LegalPage";

const description = "The terms that apply when you use Trading With Prop Firms.";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use — Trading With Prop Firms" },
      { name: "description", content: description },
      { property: "og:title", content: "Terms of Use — Trading With Prop Firms" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsOfUse,
});

function TermsOfUse() {
  return (
    <LegalPage
      title="Terms of Use"
      intro={
        <p>
          These terms apply to your use of TradingWithPropFirms.com ("the site", "we", "us"). By using the site you
          agree to them. If you do not agree, please do not use the site.
        </p>
      }
    >
      <LegalSection title="What the site is">
        <p>
          The site helps traders compare futures prop firms and find current discount codes. It is an information and
          comparison service only. We are not a prop firm, broker or financial adviser, and we do not sell evaluations or
          trading accounts. Any purchase you make is between you and the prop firm, under that firm's own terms.
        </p>
      </LegalSection>

      <LegalSection title="Information only, no advice">
        <p>
          Content on the site is general information, not financial advice. Please read our{" "}
          <Link to="/risk-disclosure" className="text-primary hover:underline">Risk Disclosure</Link>.
        </p>
      </LegalSection>

      <LegalSection title="Accuracy">
        <p>
          We try to keep firm details, prices, discount codes and Trustpilot scores accurate and up to date, but we do
          not guarantee that any information on the site is complete, current or error-free. Prop firms can change their
          offers at any time. Always check details on the firm's own website before you buy.
        </p>
      </LegalSection>

      <LegalSection title="Third-party websites and affiliate links">
        <p>
          The site links to prop firms and other third-party websites, and some of these are affiliate links (see our{" "}
          <Link to="/affiliate-disclaimer" className="text-primary hover:underline">Affiliate Disclaimer</Link>). We do
          not control those websites and are not responsible for their content, products, services, payouts, account
          decisions or privacy practices.
        </p>
      </LegalSection>

      <LegalSection title="Reviews and content you submit">
        <p>If you submit a review or other content, you confirm that:</p>
        <LegalList
          items={[
            "it is your own honest opinion based on your own experience;",
            "it is not false, misleading, abusive, defamatory or unlawful, and does not include anyone else's personal information;",
            "you are not being paid by, or connected to, the firm you are reviewing (unless you clearly say so).",
          ]}
        />
        <p>
          You allow us to display, edit for length or formatting, and remove your content on the site. We may reject or
          remove any review at our discretion. Reviews reflect the views of the people who write them, not our views.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>You agree not to:</p>
        <LegalList
          items={[
            "copy, scrape or republish large parts of the site without permission;",
            "submit spam or fake reviews, or try to manipulate rankings;",
            "interfere with the site's security or operation, or try to access parts of it you are not authorised to use;",
            "use the site for anything unlawful.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Intellectual property">
        <p>
          The site's design, text and original content belong to us or our licensors. Prop firm names, logos and
          trademarks belong to their owners and are used only to identify those firms. Their use does not mean the firms
          endorse us. Trustpilot scores are shown with a link to the source.
        </p>
      </LegalSection>

      <LegalSection title="Disclaimer and limitation of liability">
        <p>
          The site is provided "as is" and "as available". To the fullest extent allowed by law, we are not liable for
          any loss or damage arising from your use of the site or from relying on its content, including trading losses,
          evaluation or account fees, discount codes that do not work, or the actions of any prop firm. Nothing in these
          terms excludes, restricts or modifies any right or remedy you have under the Australian Consumer Law or any
          other law that cannot be excluded.
        </p>
      </LegalSection>

      <LegalSection title="Governing law">
        <p>
          These terms are governed by the laws of Australia. Any dispute relating to the site or these terms is subject
          to the non-exclusive jurisdiction of the courts of Australia.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          We may change the site or these terms at any time. The "Last updated" date at the top shows when the terms
          last changed. Continuing to use the site after a change means you accept the updated terms.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these terms? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a>. Our{" "}
          <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link> explains how we handle
          personal information.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
