import { btnBase, h2, px } from "./shared";

export default function GetStarted() {
  return (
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
  );
}
