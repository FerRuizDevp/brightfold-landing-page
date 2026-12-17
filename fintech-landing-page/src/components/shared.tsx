const px = "px-5 sm:px-10 lg:px-[120px]";
const h2 =
  "text-[28px] font-semibold leading-[36px] text-foreground sm:text-4xl sm:leading-[44px]";
const btnBase =
  "inline-flex h-[52px] items-center justify-center rounded-xl px-6 text-lg leading-7 transition-colors duration-200";
const btnPrimary = `${btnBase} bg-primary text-[#0B1F3A] hover:bg-[#34e1eb]`;
const btnSecondary = `${btnBase} border border-[#0B1F3A] text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white`;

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

export { px, h2, btnBase, btnPrimary, btnSecondary };
