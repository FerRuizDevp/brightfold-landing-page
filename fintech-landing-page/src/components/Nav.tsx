import { px } from "./shared";
import { btnPrimary } from "./shared";

const NAV = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
];

export default function Nav({
  px,
  btnPrimary,
}: {
  px: string;
  btnPrimary: string;
}) {
  return (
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
  );
}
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
</header>;
