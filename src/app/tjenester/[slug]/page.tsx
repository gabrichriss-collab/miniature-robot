import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import ButtonArrow from "@/components/ButtonArrow";
import { services } from "@/data/services";
import { site } from "@/lib/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Tjeneste" };
  const title = `${service.title} — ${site.positioning}`;
  return {
    title,
    description: service.lede,
    openGraph: { title, description: service.lede },
    twitter: { title, description: service.lede }
  };
}

/** To kolonner: kort overskrift til venstre, innhold til hoeyre. */
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
      <h2 className="display t-sub md:col-span-4">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((s) => (
        <li key={s} className="text-[1.0625rem] leading-relaxed text-charcoal/80">
          {s}
        </li>
      ))}
    </ul>
  );
}

export default function ServicePage({ params }: Params) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="bg-paper text-charcoal">
      <PageHeader kicker="Tjenester" kickerHref="/tjenester" title={service.title} lede={service.lede} />

      {/* Samme fotografi som paa kortet i forsidens slider, slik at
          siden foeles som en fortsettelse av klikket. */}
      {service.image ? (
        <div className="mx-auto max-w-[var(--page-max)] px-6 md:px-10">
          <Reveal variant="image" className="relative aspect-[4/3] w-full overflow-hidden bg-surface md:aspect-[21/9]">
            <Image
              src={service.image}
              alt={service.imageAlt ?? service.title}
              fill
              priority
              sizes="(min-width: 1408px) 1328px, 100vw"
              className="rv-media object-cover"
              style={{ objectPosition: service.imagePosition ?? "center" }}
            />
          </Reveal>
        </div>
      ) : null}

      <section className="mx-auto max-w-[var(--page-max)] space-y-16 px-6 py-20 md:space-y-24 md:px-10 md:py-28">
        <Reveal>
          <Row title="Om tjenesten">
            <p className="max-w-2xl text-[1.125rem] leading-relaxed text-charcoal/85 md:text-[1.1875rem]">
              {service.intro}
            </p>
          </Row>
        </Reveal>
        <Reveal>
          <Row title="Typisk omfang">
            <List items={service.typicalScope} />
          </Row>
        </Reveal>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-[var(--page-max)] space-y-16 px-6 py-20 md:space-y-24 md:px-10 md:py-28">
          <Reveal>
            <Row title="Materialer og løsninger">
              <List items={service.materials} />
            </Row>
          </Reveal>
          <Reveal>
            <Row title="Tekniske hensyn">
              <List items={service.technical} />
            </Row>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[var(--page-max)] space-y-16 px-6 py-20 md:space-y-24 md:px-10 md:py-28">
        <Reveal>
          <Row title="Hva påvirker prisen">
            <List items={service.priceFactors} />
          </Row>
        </Reveal>
        {service.faq.length > 0 && (
          <Reveal>
            <Row title="Vanlige spørsmål">
              <dl className="space-y-8">
                {service.faq.map((f) => (
                  <div key={f.q}>
                    <dt className="display text-[1.25rem] leading-snug md:text-[1.375rem]">{f.q}</dt>
                    <dd className="mt-2 max-w-2xl text-[1.0625rem] leading-relaxed text-charcoal/80">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </Row>
          </Reveal>
        )}
      </section>

      <section className="mx-auto max-w-[var(--page-max)] px-6 pb-20 md:px-10 md:pb-28">
        <Reveal className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="display t-section max-w-[18ch]">Klar for {service.title.toLowerCase()}?</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/kontakt?type=tilbud&tjeneste=${encodeURIComponent(service.title)}`}
              className="btn btn-dark"
            >
              Be om tilbud
              <span className="btn-arrow"><ButtonArrow /></span>
            </Link>
            <Link href="/prisestimat" className="btn btn-outline">
              Få prisestimat
            </Link>
          </div>
        </Reveal>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[var(--page-max)] px-6 pb-24 md:px-10 md:pb-32">
          <h2 className="display t-sub">Andre tjenester</h2>
          <ul className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {related.map((s) => (
              <li key={s.slug}>
                <Link href={`/tjenester/${s.slug}`} className="group block">
                  <h3 className="display text-[1.375rem] leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{s.lede}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[0.9375rem]">
                    <span className="link-line group-hover:bg-[length:100%_1px]">Les mer</span>
                    <ButtonArrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
