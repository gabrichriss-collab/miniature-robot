import Link from "next/link";
import { site } from "@/lib/site";

/* Minimal footer: navn, kontakt, sted, navigasjon og juridisk info.
   Ingen slagord, etiketter eller skillestreker — luften skiller
   gruppene. Sosiale lenker er tatt ut til firmaet har egne profiler
   (site.social peker i dag bare til forsidene til Instagram/LinkedIn). */

const nav = [
  { href: "/tjenester", label: "Tjenester" },
  { href: "/prosjekter", label: "Prosjekter" },
  { href: "/prisestimat", label: "Prisestimat" },
  { href: "/om-oss", label: "Om oss" },
  { href: "/kontakt", label: "Kontakt" }
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-night text-paper">
      <div className="mx-auto max-w-[var(--page-max)] px-6 pb-10 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-12 lg:col-span-5">
            <Link
              href="/"
              aria-label="Tømrer Kawiche — Hjem"
              className="headline inline-flex items-baseline gap-[0.3em] text-[1.5rem] leading-none tracking-tight md:text-[1.75rem]"
            >
              <span>Tømrer</span>
              <span>Kawiche</span>
            </Link>
          </div>

          <div className="space-y-6 text-paper/85 md:col-span-6 lg:col-span-4">
            <address className="not-italic">
              {site.address.street}
              <br />
              {site.address.postal} {site.address.city}
            </address>
            <p>
              <a className="uline" href={site.phoneHref}>
                {site.phone}
              </a>
              <br />
              <a className="uline" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>

          <nav aria-label="Bunnmeny" className="md:col-span-6 lg:col-span-3">
            <ul className="space-y-2 text-paper/85">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link className="uline" href={l.href}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-20 flex flex-col gap-3 text-[0.8125rem] text-paper/60 md:mt-28 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName} · <span className="whitespace-nowrap">Org.nr. {site.orgNumber}</span> ·{" "}
            <span className="whitespace-nowrap">MVA-registrert</span>
          </p>
          <Link className="uline self-start md:self-auto" href="/personvern">
            Personvern
          </Link>
        </div>
      </div>
    </footer>
  );
}
