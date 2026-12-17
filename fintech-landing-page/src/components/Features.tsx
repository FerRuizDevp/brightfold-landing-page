import { PlainCard, px, h2 } from "./shared";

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

export default function Features({
  features = FEATURES,
}: {
  features?: { title: string; body: string }[];
}) {
  return (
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
        {features.map((f) => (
          <PlainCard
            key={f.title}
            title={f.title}
            body={f.body}
            minH="min-h-[176px]"
          />
        ))}
      </div>
    </section>
  );
}
