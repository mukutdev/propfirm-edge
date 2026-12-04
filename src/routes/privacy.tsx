import { createFileRoute, Link } from "@tanstack/react-router";
import { LegalPage, LegalSection, LegalList, CONTACT_EMAIL } from "@/components/legal/LegalPage";

const description = "What personal information Trading With Prop Firms collects, why, who it is shared with, and your choices.";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Trading With Prop Firms" },
      { name: "description", content: description },
      { property: "og:title", content: "Privacy Policy — Trading With Prop Firms" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={
        <p>
          This policy explains what information TradingWithPropFirms.com ("we", "us") collects when you use the site,
          how we use it and the choices you have. We keep the information we collect to a minimum and we do not sell it.
        </p>
      }
    >
      <LegalSection title="Information you give us">
        <LegalList
          items={[
            <><strong className="text-foreground">Email newsletter:</strong> your email address, if you sign up for updates.</>,
            <><strong className="text-foreground">Contact form:</strong> your name, email address, the reason for contacting us and your message.</>,
            <><strong className="text-foreground">Trader reviews:</strong> the display name, star rating and review text you submit. Reviews are checked before they are published, and once published they are visible to everyone, so do not include personal details you do not want made public.</>,
          ]}
        />
      </LegalSection>

      <LegalSection title="Information collected automatically">
        <LegalList
          items={[
            "Our hosting and database providers keep standard technical logs, such as IP address, browser type, pages requested and the time of the request, to run the site securely and fix problems.",
            "Some pages show content from other services (see below). Those services may set their own cookies or collect technical information when their content loads.",
          ]}
        />
      </LegalSection>

      <LegalSection title="How we use your information">
        <LegalList
          items={[
            "To reply to messages you send us.",
            "To send the newsletter or updates you signed up for. Every email includes a way to unsubscribe.",
            "To publish and moderate trader reviews.",
            "To keep the site working, secure and free of spam and abuse.",
          ]}
        />
        <p>We do not sell, rent or trade your personal information.</p>
      </LegalSection>

      <LegalSection title="Services we use">
        <p>We rely on a small number of third-party services to run the site. They process information on our behalf or provide content shown on our pages:</p>
        <LegalList
          items={[
            <><strong className="text-foreground">Supabase</strong> — database and backend hosting (stores reviews and site data).</>,
            <><strong className="text-foreground">Our email provider</strong> — to send newsletters and replies.</>,
            <><strong className="text-foreground">TradingView</strong> — market data, charts and the economic calendar widgets.</>,
            <><strong className="text-foreground">YouTube</strong> — embedded videos.</>,
            <><strong className="text-foreground">Google</strong> — web fonts and firm logo images.</>,
            <><strong className="text-foreground">rss2json</strong> — to load public news headlines.</>,
          ]}
        />
        <p>Each of these services has its own privacy policy. We encourage you to read them.</p>
        <p>
          Some of these providers store or process information outside Australia, including in the United States and
          other countries. By using the site you understand that your information may be handled overseas by these
          providers.
        </p>
        <p>
          When you click a link to a prop firm, you leave our site and that firm's own privacy policy applies. If you
          use an affiliate link or code, the firm may tell us that a sale came from this site, but it does not share
          your personal details with us for this purpose.
        </p>
      </LegalSection>

      <LegalSection title="How long we keep information">
        <LegalList
          items={[
            "Newsletter emails: until you unsubscribe or ask us to delete them.",
            "Contact messages: for as long as needed to deal with your request, and then for a reasonable period in case you contact us again.",
            "Published reviews: for as long as the review is shown on the site, or until you ask us to remove it.",
          ]}
        />
      </LegalSection>

      <LegalSection title="Your choices and rights">
        <p>You can ask us at any time to:</p>
        <LegalList
          items={[
            "tell you what personal information we hold about you;",
            "correct it or delete it;",
            "remove a review you submitted;",
            "stop sending you emails (you can also use the unsubscribe link in any email).",
          ]}
        />
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">{CONTACT_EMAIL}</a> and we
          will respond within a reasonable time. We are based in Australia and aim to handle personal information in line
          with the Australian Privacy Principles. If you are not satisfied with our response to a privacy concern, you
          can contact the Office of the Australian Information Commissioner (oaic.gov.au). If you live elsewhere, you
          may have additional rights under your local privacy laws.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          We use reputable providers and take reasonable steps to protect your information. No website or online
          service is completely secure, so we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection title="Age">
        <p>This site is intended for adults (18+). We do not knowingly collect information from anyone under 18.</p>
      </LegalSection>

      <LegalSection title="Changes to this policy">
        <p>
          We may update this policy from time to time. The "Last updated" date at the top shows when it last changed.
          See also our <Link to="/terms" className="text-primary hover:underline">Terms of Use</Link>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
