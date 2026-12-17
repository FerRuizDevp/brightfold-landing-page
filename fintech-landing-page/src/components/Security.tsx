import { PlainCard, px, h2 } from "./shared";

const COMMITMENTS = [
  ["256-bit", "encryption"],
  ["Read-only", "access"],
  ["2-step", "verification"],
];

const TESTIMONIALS: [string, string][] = [
  ["“I finally know what's left after bills.”", "Alex · Sample testimonial"],
  ["“Setting up took five minutes.”", "Jamie · Sample testimonial"],
];

export default function Security() {
  return (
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
          <PlainCard key={who} title={q} body={who} dark minH="min-h-[176px]" />
        ))}
      </div>
    </section>
  );
}
