export function meta() {
  return [
    { title: "Brightfold" },
    {
      name: "description",
      content:
        "Brightfold brings your accounts, bills, and savings goals into one clear view.",
    },
  ];
}

const NAV = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
];

const STEPS = [
  {
    title: "1. Connect your accounts.",
    body: "Link your bank in under two minutes with read-only access.",
  },
  {
    title: "2. See the full picture.",
    body: "Spending, bills, and balances sorted automatically.",
  },
  {
    title: "3. Reach your goals.",
    body: "Set a goal and let Brightfold round up and save toward it.",
  },
];

const FEATURES = [
  {
    title: "Automatic categories.",
    body: "Every purchase sorted for you, with no spreadsheets.",
  },
  {
    title: "Bill reminders.",
    body: "Know what's due and when, before it's late.",
  },
  {
    title: "Savings goals.",
    body: "Build a buffer, a trip fund, or a down payment, one round-up at a time.",
  },
  {
    title: "Spending insights.",
    body: "Plain-language summaries of where your money went this month.",
  },
];

const COMMITMENTS = [
  ["256-bit", "encryption"],
  ["Read-only", "access"],
  ["2-step", "verification"],
];

const TESTIMONIALS: [string, string][] = [
  ["“I finally know what's left after bills.”", "Alex · Sample testimonial"],
  ["“Setting up took five minutes.”", "Jamie · Sample testimonial"],
];

const FOOTER_LINKS = ["About", "Security", "Help", "Privacy"];

const px = "px-5 sm:px-10 lg:px-[120px]";
const h2 =
  "text-[28px] font-semibold leading-[36px] text-foreground sm:text-4xl sm:leading-[44px]";
const btnBase =
  "inline-flex h-[52px] items-center justify-center rounded-xl px-6 text-lg leading-7 transition-colors duration-200";
const btnPrimary = `${btnBase} bg-primary text-[#0B1F3A] hover:bg-[#34e1eb]`;
const btnSecondary = `${btnBase} border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white`;

function PlainCard({
  title,
  body,
  dark,
  minH,
}: {
  title: string;
  body: string;
  dark?: boolean;
  minH: string;
}) {
  return (
    <div
      className={`flex flex-col gap-2 rounded-2xl border p-8 ${minH} ${
        dark
          ? "border-[#5B6B7F] bg-[#0B1F3A] text-white"
          : "border-border bg-white"
      }`}
    >
      <h3
        className={`text-[22px] font-semibold leading-7.5 ${
          dark ? "text-white" : "text-[#0B1F3A]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`text-lg leading-7 ${
          dark
            ? "text-white font-semibold text-[22px] leading-7.5"
            : "text-[#1B2B3F]"
        }`}
      >
        {body}
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2 text-sm leading-5">
      <span className="flex-1 text-muted-foreground">{label}</span>
      <span className="text-[#0B1F3A]">{value}</span>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="flex w-full max-w-[320px] flex-col gap-4 rounded-[40px] border-[6px] border-[#0B1F3A] bg-white p-6">
      <div className="flex gap-4 text-sm leading-5 text-[#0B1F3A]">
        <span className="flex-1">9:41</span>
        <span>•••</span>
      </div>
      <div className="text-xl font-semibold leading-7 text-[#0B1F3A]">
        Brightfold
      </div>
      <div className="flex flex-col gap-2 rounded-2xl bg-primary p-4 text-[#0B1F3A]">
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
        <span className="text-sm leading-5 text-[#0B1F3A]">
          A little closer to your trip
        </span>
        <div className="h-2 w-full overflow-hidden rounded bg-border">
          <div className="h-2 w-1/2 rounded bg-[#0B1F3A]" />
        </div>
        <span className="text-sm leading-5 text-muted-foreground">
          $500 of $1,000 saved
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <div className="text-xl font-semibold leading-7 text-[#0B1F3A]">
          Recent spending
        </div>
        <div className="flex gap-2 text-sm leading-5">
          <span className="flex-1 text-[#1B2B3F]">Groceries</span>
          <span className="text-[#0B1F3A]">−$64.20</span>
        </div>
        <div className="flex gap-2 text-sm leading-5">
          <span className="flex-1 text-[#1B2B3F]">Coffee</span>
          <span className="text-[#0B1F3A]">−$4.80</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen w-full bg-white text-foreground">
      <header
        className={`flex flex-wrap items-center gap-x-8 gap-y-3 bg-[#dcecfa] py-6 ${px}`}
      >
        <a
          href="#top"
          className="flex-1 text-[22px] font-bold leading-7.5 text-[#0B1F3A]"
        >
          {"Brightfold"}
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-lg leading-7 text-[#0B1F3A]"
            >
              {n.label}
            </a>
          ))}
        </nav>
        <a href="#get-started" className={`${btnPrimary} w-37.5`}>
          Get started
        </a>
      </header>

      <section
        id="top"
        className="flex flex-col bg-white lg:flex-row lg:items-stretch"
      >
        <div className="flex min-w-0 flex-col justify-center gap-8 px-5 py-12 sm:px-10 lg:w-1/2 lg:py-24 lg:pl-30 lg:pr-12">
          <p className="text-sm leading-5 text-muted-foreground">
            A LITTLE CLARITY. A LOT MORE CONFIDENCE.
          </p>
          <h1 className="text-5xl font-bold leading-14 text-[#0B1F3A] lg:text-[56px] lg:leading-16">
            Money that
            <br />
            makes sense.
          </h1>
          <p className="text-lg leading-7 text-[#1B2B3F]">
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
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.2), rgba(255,255,255,0.2)), url(/phone-bg.jpg)",
          }}
        >
          <PhoneMockup />
          <p className="text-sm font-semibold leading-5 text-white [text-shadow:0_2px_6px_rgba(0,0,0,0.5)]">
            Sample dashboard · Illustrative data
          </p>
        </div>
      </section>

      <section
        id="how-it-works"
        className={`flex flex-col gap-12 bg-[#dcecfa] py-16 lg:py-24 ${px}`}
      >
        <h2 className={h2}>How it works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <PlainCard
              key={s.title}
              title={s.title}
              body={s.body}
              minH="min-h-[200px]"
            />
          ))}
        </div>
      </section>

      <section
        id="features"
        className={`flex flex-col gap-12 bg-white py-16 lg:py-24 ${px}`}
      >
        <div className="flex flex-col gap-4">
          <h2 className={h2}>A clearer view of your money.</h2>
          <p className="text-lg leading-7 text-muted-foreground">
            Less busywork. More room for what matters.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {FEATURES.map((f) => (
            <PlainCard
              key={f.title}
              title={f.title}
              body={f.body}
              minH="min-h-[176px]"
            />
          ))}
        </div>
      </section>

      <section
        id="security"
        className={`flex flex-col items-center text-center gap-12 bg-[#0B1F3A] py-16 lg:py-24 ${px}`}
      >
        <h2 className={`${h2} text-white!`}>Your data stays yours.</h2>
        <div className="grid w-full gap-8 md:grid-cols-3">
          {COMMITMENTS.map(([big, small]) => (
            <div
              key={big}
              className="flex flex-col gap-2 text-white items-center"
            >
              <span className="text-4xl font-semibold leading-11">{big}</span>
              <span className="text-lg leading-7">{small}</span>
            </div>
          ))}
        </div>
        <div className="grid w-full gap-6 md:grid-cols-2">
          {TESTIMONIALS.map(([q, who]) => (
            <PlainCard
              key={who}
              title={q}
              body={who}
              dark
              minH="min-h-[176px]"
            />
          ))}
        </div>
      </section>

      <section
        id="get-started"
        className={`flex flex-col items-center gap-12 bg-primary py-16 lg:py-24 ${px}`}
      >
        <h2 className={`${h2} text-center text-[#0B1F3A]`}>
          Ready for a clearer month?
        </h2>
        <a
          href="#top"
          className={`${btnBase} bg-[#0B1F3A] text-white hover:bg-[#34e1eb] hover:text-[#0B1F3A]`}
        >
          Create your free account
        </a>
      </section>

      <footer
        className={`flex flex-col gap-12 bg-[#b8f3e1] py-16 lg:py-24 ${px}`}
      >
        <div className="flex flex-wrap items-center gap-8">
          <span className="flex-1 text-[22px] font-semibold leading-7.5 text-[#0B1F3A]">
            Brightfold
          </span>
          <nav className="flex gap-8">
            {FOOTER_LINKS.map((l) => (
              <a
                key={l}
                href="#top"
                className="text-sm leading-5 text-muted-foreground"
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
        <p className="text-sm items-centerleading-5 text-muted-foreground">
          © 2026 Brightfold. Concept project, not a real product.
        </p>
      </footer>
    </div>
  );
}
