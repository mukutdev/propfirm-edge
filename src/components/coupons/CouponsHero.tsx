export function CouponsHero() {
  return (
    <section className="relative pt-36 pb-16 overflow-hidden border-b border-border">
      <div className="relative max-w-7xl mx-auto px-6">
        <nav className="text-xs text-muted-foreground mb-6" aria-label="Breadcrumb">
          <a href="/" className="hover:text-foreground">Home</a>
          <span className="mx-2 text-muted-foreground">/</span>
          <span className="text-foreground/80">Coupons</span>
        </nav>
        <h1 className="font-display font-bold text-4xl md:text-6xl tracking-normal">
          Prop Firm <span className="text-gradient">Discount Codes</span>
        </h1>
        <p className="mt-4 text-muted-foreground text-base md:text-lg max-w-2xl">
          Verified codes, checked regularly. No expired promo pages wasting your time.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs text-foreground/90">
            <span className="text-positive">✓</span> Verified & Working Codes
          </span>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs text-foreground/90">
            <span className="text-positive">✓</span> Updated Weekly
          </span>
        </div>
      </div>
    </section>
  );
}