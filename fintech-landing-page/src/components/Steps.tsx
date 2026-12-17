import { PlainCard, px, h2 } from "./shared";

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

export default function Steps({
  steps = STEPS,
}: {
  steps?: { title: string; body: string }[];
}) {
  return (
    <section
      id="steps"
      className={`flex flex-col gap-12 bg-[#dcecfa] py-16 lg:py-24 ${px}`}
    >
      <h2 className={h2}>How it works</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {steps.map((s) => (
          <PlainCard
            key={s.title}
            title={s.title}
            body={s.body}
            minH="min-h-[200px]"
          />
        ))}
      </div>
    </section>
  );
}
