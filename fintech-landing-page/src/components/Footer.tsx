const FOOTER_LINKS = ["About", "Security", "Help", "Privacy"];

export default function Footer({ px }: { px: string }) {
  return (
    <footer
      className={`flex flex-col gap-12 bg-[#b8f3e1] py-16 lg:py-24 ${px}`}
    >
      <div className="flex flex-wrap items-center gap-8">
        <span className="flex-1 text-[22px] font-semibold leading-7.5 text-navy">
          Brightfold
        </span>
        <nav className="flex gap-8">
          {FOOTER_LINKS.map((l) => (
            <a
              key={l}
              href="#top"
              className="text-sm leading-5 text-muted-foreground focus-visible:outline-white"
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
  );
}
