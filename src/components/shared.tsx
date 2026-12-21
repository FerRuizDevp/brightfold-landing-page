const px = "px-5 sm:px-10 lg:px-[120px]";
const h2 = "text-[28px] font-semibold leading-9 text-foreground sm:text-h2";
const btnBase =
  "inline-flex h-[52px] items-center justify-center rounded-xl px-6 text-lg leading-7 transition-colors duration-200";
const btnPrimary = `${btnBase} bg-primary text-navy hover:bg-mint`;
const btnSecondary = `${btnBase} border border-navy text-navy hover:bg-navy hover:text-white`;

export function PlainCard({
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
        dark ? "border-[#5B6B7F] bg-navy text-white" : "border-border bg-white"
      }`}
    >
      <h3
        className={`text-h3 font-semibold ${dark ? "text-white" : "text-navy"}`}
      >
        {title}
      </h3>
      <p
        className={
          dark
            ? "text-h3 font-semibold text-white"
            : "text-lg leading-7 text-ink"
        }
      >
        {body}
      </p>
    </div>
  );
}

export { px, h2, btnBase, btnPrimary, btnSecondary };
