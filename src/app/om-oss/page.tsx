import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Om oss",
  description:
    "Håndverket bak Tømrer Kawiche — bygget rundt nøye utførelse, praktiske løsninger og arbeid som er ment å vare."
};

const philosophy = [
  {
    t: "Forarbeidet",
    b: "Vi bruker tid på befaring, planlegging og materialvalg før første spiker treffer. Det gjør jobben roligere når den først går."
  },
  {
    t: "Utførelsen",
    b: "Ett prosjekt av gangen. Du snakker med samme håndverker fra befaring til overlevering — ingen mellomledd."
  },
  {
    t: "Detaljene",
    b: "Skjulte innfestinger, riktig lufting, tette overganger. De valgene som ikke synes når huset er ferdig, men som avgjør levetiden."
  },
  {
    t: "Materialene",
    b: "Vi jobber først og fremst i tre. Vi velger materialer som eldes riktig og som kan repareres seinere om det trengs."
  }
];

/**
 * TODO: VERIFY QUALIFICATIONS
 *
 * Only list items that Gabriel Kawiche actually holds. Confirm each of
 * these before publishing — do not add unverified certifications.
 */
const qualifications = [
  { t: "Svennebrev", b: "Fagbrev i tømrerfaget." },
  { t: "8+ års erfaring", b: "Nybygg og rehabilitering." },
  { t: "HMS", b: "Grunnkurs i HMS for utøvende arbeid." },
  { t: "Varme arbeider", b: "Sertifikat for varme arbeider." },
  { t: "Lift", b: "Sertifikat for personløfter (klasse B)." }
];

export default function OmOssPage() {
  return (
    <>
      <PageHeader
        kicker="Om oss"
        title="Håndverket bak Tømrer Kawiche."
        lede="Tømrer Kawiche er bygget rundt nøye utførelse, praktiske løsninger og arbeid som er ment å vare. Vi tar oppdrag der vi kan følge jobben hele veien — fra første befaring til siste kontroll."
      />

      {/* Gabriel intro */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 pb-24 md:px-10 md:pb-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="display t-sub">Bak firmaet</h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-lg text-ink/85">
            <p>
              Gabriel Kawiche er tømreren bak firmaet. Han tar oppdrag i
              Bergen og omegn — fra mindre snekkerarbeid til
              tilbygg og rehabilitering.
            </p>
            <p>
              Kombinasjonen av åtte års erfaring med både nybygg og rehab
              gjør at han kjenner byggemåten fra flere epoker — og vet hva
              som fungerer når nytt skal møte gammelt.
            </p>
            <p>
              Firmaet tar én jobb av gangen. Du snakker med Gabriel selv
              gjennom hele prosjektet — planlegging, utførelse og
              ferdigstillelse.
            </p>
            {/* TODO: ADD REAL WORKING/PROJECT PHOTO OF GABRIEL — replace this note with a working photograph rather than a corporate portrait */}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-32">
          <h2 className="display t-sub mb-10 md:mb-14">Filosofien</h2>
          <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-4">
            {philosophy.map((v) => (
              <article key={v.t}>
                <h3 className="display text-[1.375rem] leading-tight md:text-[1.5rem]">{v.t}</h3>
                <p className="mt-3 text-ink/75">{v.b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="display t-sub">Kvalifikasjoner</h2>
            <p className="mt-6 max-w-sm text-ink/70">
              Bare verifiserte kvalifikasjoner — dokumentasjon kan sendes
              på forespørsel.
            </p>
          </div>
          <ul className="md:col-span-8 grid gap-6 md:grid-cols-2">
            {qualifications.map((q) => (
              <li key={q.t}>
                <p className="display text-[1.375rem] leading-tight">{q.t}</p>
                <p className="mt-2 text-sm text-ink/70">{q.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Signature */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 pb-24 md:px-10 md:pb-32">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <p className="serif-accent text-[clamp(1.5rem,1.2rem+1.4vw,2.25rem)] leading-tight text-ink/80">
            Spread love for a good handverk.
          </p>
          <Link
            href="/kontakt?type=tilbud"
            className="btn btn-outline group"
          >
            Be om tilbud
            <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </section>
    </>
  );
}
