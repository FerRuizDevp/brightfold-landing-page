export function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 text-sm leading-5">
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="text-navy">{value}</span>
    </div>
  );
}

export function PhoneMockup() {
  return (
    <div
      className="flex max-w-[320px] flex-col gap-4 rounded-[40px] border-[6px] border-navy bg-white p-6"
      role="img"
      aria-label="Sample Brightfold dashboard showing safe-to-spend balance and savings goal"
    >
      <div className="flex gap-4 text-sm leading-5 text-navy">
        <span className="flex-1">9:41</span>
        <span>•••</span>
      </div>
      <div className="text-xl font-semibold leading-7 text-navy">
        Brightfold
      </div>
      <div className="flex flex-col gap-2 rounded-2xl bg-primary p-4 text-navy">
        <span className="text-sm leading-5">Safe to spend</span>
        <span className="text-[28px] font-semibold leading-9">$1,284.50</span>
        <span className="text-sm leading-5">After bills &amp; savings</span>
      </div>
      <div className="flex flex-col gap-2">
        <Row label="Total balance" value="$2,430.00" />
        <Row label="Upcoming bills" value="$645.50" />
        <Row label="Set aside for goals" value="$500.00" />
      </div>
      <div className="flex flex-col gap-2 rounded-xl bg-secondary p-4">
        <span className="text-sm leading-5 text-navy">
          A little closer to your trip
        </span>
        <div className="h-2 w-full overflow-hidden rounded bg-border">
          <div className="h-2 w-1/2 rounded bg-navy" />
        </div>
        <span className="text-sm leading-5 text-muted-foreground">
          $500 of $1,000 saved
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="text-xl font-semibold leading-7 text-navy">
          Recent spending
        </div>
        <div className="flex gap-2 text-sm leading-5">
          <span className="flex-1 text-ink">Groceries</span>
          <span className="text-navy">−$64.20</span>
        </div>
        <div className="flex gap-2 text-sm leading-5">
          <span className="flex-1 text-ink">Coffee</span>
          <span className="text-navy">−$4.80</span>
        </div>
      </div>
    </div>
  );
}

export default function Hero({
  btnPrimary,
  btnSecondary,
}: {
  btnPrimary: string;
  btnSecondary: string;
}) {
  return (
    <section
      id="hero"
      className="flex flex-col bg-white lg:flex-row lg:items-stretch"
    >
      <div className="flex min-w-0 flex-col justify-center gap-8 px-5 py-12 sm:px-10 lg:w-1/2 lg:py-24 lg:pl-30 lg:pr-12">
        <p className="text-sm leading-5 text-muted-foreground">
          A LITTLE CLARITY. A LOT MORE CONFIDENCE.
        </p>
        <h1 className="text-5xl font-bold leading-14 text-navy lg:text-[56px] lg:leading-16">
          Money that
          <br />
          makes sense.
        </h1>
        <p className="text-lg leading-7 text-ink">
          Brightfold brings your accounts, bills, and savings goals into one
          clear view, so you always know what you can spend.
        </p>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-4">
            <a href="#get-started" className={btnPrimary}>
              Get started free
            </a>
            <a href="#how-it-works" className={btnSecondary}>
              See how it works
            </a>
          </div>
          <p className="text-sm leading-5 text-muted-foreground">
            No credit card needed · Bank-level encryption
          </p>
        </div>
      </div>
      <div
        className="flex flex-col items-center justify-center gap-4 bg-cover bg-center px-4 py-12 lg:w-1/2 lg:py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(11,31,58,0.55), rgba(11,31,58,0.55)), url(${import.meta.env.BASE_URL}phone-bg.webp)`,
        }}
      >
        <PhoneMockup />
        <p className="text-sm font-semibold leading-5 text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.5)]">
          Sample dashboard · Illustrative data
        </p>
      </div>
    </section>
  );
}
