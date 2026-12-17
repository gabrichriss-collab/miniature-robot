import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { servicesInHomeOrder as services } from "@/data/services";
import Reveal from "@/components/Reveal";
import ButtonArrow from "@/components/ButtonArrow";

export const metadata: Metadata = {
  title: "Tjenester",
  description:
    "Rehabilitering, tilbygg, terrasse, fasade, vinduer og innvendige arbeider i Bergen og omegn."
};

export default function TjenesterPage() {
  return (
    <div className="bg-paper text-charcoal">
      <PageHeader
        kicker="Tjenester"
        title="Det vi gjør."
        lede="Vi tar hele jobben fra befaring til overlevering — rehab, tilbygg, terrasse, fasade, vinduer og innvendige arbeider. Alt starter med en samtale og en gjennomgang av prosjektet."
      />

      <section className="mx-auto max-w-[var(--page-max)] px-6 pb-24 md:px-10 md:pb-32">
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
              <Link href={`/tjenester/${s.slug}`} className="group block">
                <h2 className="display t-sub">{s.title}</h2>
                <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed text-charcoal/75">{s.lede}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-[0.9375rem]">
                  <span className="link-line group-hover:bg-[length:100%_1px]">Les mer</span>
                  <ButtonArrow />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-6 md:mt-28 md:flex-row md:items-center">
          <p className="max-w-lg text-[1.0625rem] leading-relaxed text-charcoal/75">
            Har prosjektet flere elementer? De fleste jobber overlapper — vi
            tar rollen som ansvarlig håndverker og koordinerer det som
            trengs.
          </p>
          <Link href="/kontakt?type=tilbud" className="btn btn-dark">
            Be om tilbud
            <span className="btn-arrow"><ButtonArrow /></span>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
