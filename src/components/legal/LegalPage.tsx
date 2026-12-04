import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Navbar } from "@/components/home/Navbar";
import { Footer } from "@/components/home/Footer";

export const LEGAL_LAST_UPDATED = "4 December 2026";
export const CONTACT_EMAIL = "info@tradingwithpropfirms.com";

const legalLinks = [
  { to: "/affiliate-disclaimer", label: "Affiliate Disclaimer" },
  { to: "/privacy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Use" },
  { to: "/risk-disclosure", label: "Risk Disclosure" },
] as const;

export function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 pb-24 pt-40">
        <h1 className="font-display text-4xl font-bold md:text-5xl">{title}</h1>
        <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">Last updated: {LEGAL_LAST_UPDATED}</p>

        <nav aria-label="Legal pages" className="mt-6 flex flex-wrap gap-2">
          {legalLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary hover:text-foreground"
              activeProps={{ className: "border-primary text-foreground" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {intro && <div className="mt-8 text-base leading-relaxed text-foreground/90">{intro}</div>}

        <div className="mt-8 space-y-10 leading-relaxed text-muted-foreground">{children}</div>

        <p className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground">
          Questions about this page? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary hover:underline">
            {CONTACT_EMAIL}
          </a>{" "}
          or use our <Link to="/contact" className="text-primary hover:underline">contact page</Link>.
        </p>
      </section>
      <Footer />
    </main>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-display text-xl font-bold text-foreground md:text-2xl">{title}</h2>
      {children}
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-primary">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
