import Link from "next/link";

/**
 * Felles toppdel for alle undersider, i samme hvite system som forsiden:
 * liten innledning (vanlig skrift, ingen versaler), overskrift i
 * Instrument Sans (.t-page: 32 / 40 / 52 px) og en rolig ingress.
 * Teksten toner inn med samme bevegelse som hero-en.
 */
export default function PageHeader({
  kicker,
  kickerHref,
  title,
  lede
}: {
  kicker?: string;
  /** Gjoer innledningen til en lenke tilbake (f.eks. til /tjenester). */
  kickerHref?: string;
  title: string;
  lede?: string;
}) {
  return (
    <header className="mx-auto max-w-[var(--page-max)] px-6 pb-12 pt-28 md:px-10 md:pb-16 md:pt-40">
      {kicker ? (
        <p className="kicker fade-in" style={{ animationDelay: "100ms" }}>
          {kickerHref ? (
            <Link href={kickerHref} className="link-line">
              {kicker}
            </Link>
          ) : (
            kicker
          )}
        </p>
      ) : null}
      <h1 className="display t-page fade-in mt-3 max-w-[20ch] md:mt-4" style={{ animationDelay: "200ms" }}>
        {title}
      </h1>
      {lede ? (
        <p className="lede fade-in mt-5 md:mt-6" style={{ animationDelay: "320ms" }}>
          {lede}
        </p>
      ) : null}
    </header>
  );
}
