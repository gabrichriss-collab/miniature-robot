import Link from "next/link";

export const metadata = {
  title: "Siden finnes ikke"
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[80svh] max-w-[var(--page-max)] flex-col justify-center px-6 py-40 md:px-10">
      <p className="kicker mb-4">404 — Feil spor</p>
      <h1 className="display t-page">
        Denne siden
        <br />
        er ikke bygget.
      </h1>
      <p className="lede mt-6">
        Adressen finnes ikke — eller så er den flyttet. Vend tilbake til
        forsiden, eller ta kontakt om du leter etter noe spesielt.
      </p>
      <div className="mt-12 flex flex-wrap gap-6">
        <Link
          href="/"
          className="btn btn-dark group !pr-5"
        >
          Til forsiden
          <span
            aria-hidden
            className="transition-transform duration-500 ease-swoop group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
        <Link href="/kontakt" className="link-line self-center text-[0.9375rem]">
          Kontakt oss →
        </Link>
      </div>
    </section>
  );
}
