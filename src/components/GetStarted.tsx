import { btnBase, h2, px } from "./shared";

export default function GetStarted() {
  return (
    <section
      id="get-started"
      className={`flex flex-col items-center gap-12 bg-primary py-16 lg:py-24 ${px}`}
    >
      <h2 className={`${h2} text-center text-navy`}>
        Ready for a clearer month?
      </h2>
      <a
        href="#top"
        className={`${btnBase} bg-navy text-white hover:bg-mint hover:text-navy`}
      >
        Create your free account
      </a>
    </section>
  );
}
