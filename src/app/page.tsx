import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import FeaturedProjectsMosaic from "@/components/FeaturedProjectsMosaic";
import UnderConstructionBanner from "@/components/UnderConstructionBanner";
import HeroVideo from "@/components/HeroVideo";
import Reveal from "@/components/Reveal";

/* FORSIDE-PROTOTYPE (des. 2026)
   Redaksjonell, hvit forside der fotografiet og typografien baerer
   uttrykket. Alt innhold er det samme som foer — ingen nye prosjekter,
   omtaler eller sertifiseringer. Se globals.css for typografi (.display,
   .serif-accent, .t-*) og bevegelse (.line-mask, .rv). */

const processSteps = [
  {
    t: "Forespørsel",
    b: "Du beskriver prosjektet — via kontaktskjema, telefon eller prisestimat-verktøyet."
  },
  {
    t: "Befaring",
    b: "Vi kommer på befaring, ser på eksisterende forhold og går gjennom praktiske løsninger og materialer."
  },
  {
    t: "Tilbud",
    b: "Du får et skriftlig tilbud med tydelig omfang, timepris og materialkostnader."
  },
  {
    t: "Utførelse",
    b: "Arbeidet utføres etter avtalt løsning og fremdrift. Du får jevnlige oppdateringer underveis."
  },
  {
    t: "Ferdigstillelse",
    b: "Vi går gjennom prosjektet sammen før overlevering og retter opp eventuelle merknader."
  }
];

const craftDetails = [
  { k: "Skjøter", b: "Presise treskjøter der de vises, skjulte innfestinger der de ikke skal vises." },
  { k: "Lufting", b: "Riktig luftespalte bak kledning og over isolasjon — huset må puste." },
  { k: "Tetting", b: "Vindsperre og dampsperre uten hull. Vannbrett som leder vann bort fra konstruksjon." },
  { k: "Overganger", b: "Der gammelt møter nytt — foringer, gerikter og beslag som holder over tid." }
];

const bySlug = (slug: string) => services.find((s) => s.slug === slug)!;

function Arrow() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.4}>
      <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Tjeneste med fotografi: stort bilde, kort bildetekst under. */
function ServiceFigure({
  slug,
  index,
  aspect,
  sizes,
  className = "",
  delay = 0
}: {
  slug: string;
  index: number;
  aspect: string;
  sizes: string;
  className?: string;
  delay?: number;
}) {
  const s = bySlug(slug);
  return (
    <Link href={`/tjenester/${s.slug}`} className={`zoom-parent group block ${className}`}>
      <Reveal variant="image" delay={delay} className={`relative w-full overflow-hidden bg-surface ${aspect}`}>
        <div className="rv-media absolute inset-0">
          <div className="zoom-child absolute inset-0">
            <Image
              src={s.image!}
              alt={s.imageAlt ?? s.title}
              fill
              sizes={sizes}
              className="object-cover"
              style={{ objectPosition: s.imagePosition ?? "center" }}
            />
          </div>
        </div>
      </Reveal>
      <Reveal delay={delay + 120} className="mt-5 grid grid-cols-[2.5rem_1fr] gap-x-2 md:mt-6">
        <span className="label pt-1.5 text-muted">{String(index).padStart(2, "0")}</span>
        <div>
          <h3 className="display text-[1.75rem] leading-tight md:text-[2.125rem]">{s.title}</h3>
          <p className="mt-2 max-w-[34rem] text-muted">{s.lede}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] text-charcoal">
            <span className="link-line group-hover:[background-size:100%_1px]">Les mer</span>
            <Arrow />
          </span>
        </div>
      </Reveal>
    </Link>
  );
}

export default function Home() {
  const featured = projects.slice(0, 4);
  const hasRealProjects = projects.length > 0;
  const textOnly = services.filter((s) => !s.image);

  return (
    <div data-theme="white" className="bg-paper text-charcoal">
      {/* 1. HERO — fullskjerms film, stor overskrift nede til venstre. */}
      <section
        data-hero
        className="relative flex h-[100svh] min-h-[620px] w-full items-end overflow-hidden bg-night text-paper"
      >
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(125% 95% at 78% 20%, #8a7357 0%, #6a5741 22%, #453a2b 46%, #262219 72%, #15160f 100%)"
          }}
        />
        {/* Filmen roer seg sakte fra 106 % til 100 % ved lasting. */}
        <div className="hero-media absolute inset-0">
          <HeroVideo />
        </div>
        {/* Skygge: tyngst nederst der teksten staar. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(12,13,12,0.82) 0%, rgba(12,13,12,0.45) 32%, rgba(12,13,12,0.08) 60%, rgba(12,13,12,0.35) 100%)"
          }}
        />
        <div aria-hidden className="grain absolute inset-0" />

        {/* pb-24 under lg: handlingsmenyen nederst paa mobil/nettbrett
            (ca. 53 px) skal ikke dekke knappene. */}
        <div className="relative z-10 mx-auto w-full max-w-[var(--page-max)] px-6 pb-24 md:px-10 lg:pb-14">
          <p className="fade-in label mb-6 flex items-center gap-3 text-paper/85 md:mb-8" style={{ animationDelay: "200ms" }}>
            <span aria-hidden className="h-px w-8 bg-paper/60" />
            Forpliktet til perfeksjon
          </p>
          <h1 className="display t-hero">
            <span className="line-mask">
              <span style={{ animationDelay: "250ms" }}>Vi bygger i tre.</span>
            </span>
            <span className="line-mask">
              <span className="serif-accent" style={{ animationDelay: "420ms" }}>
                For kommende generasjoner.
              </span>
            </span>
          </h1>

          <div
            className="fade-in mt-8 flex flex-col gap-6 border-t border-paper/25 pt-6 md:mt-12 md:flex-row md:items-end md:justify-between md:pt-8"
            style={{ animationDelay: "700ms" }}
          >
            <p className="max-w-[30rem] text-[1rem] leading-snug text-paper/90 md:text-[1.0625rem]">
              Tømrer i Bergen og omegn. Rehabilitering, tilbygg, terrasser,
              fasader, vinduer og dører — utført med omtanke for detaljene.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/prisestimat" className="btn btn-light">
                Få prisestimat
                <span className="btn-arrow"><Arrow /></span>
              </Link>
              <Link href="/kontakt?type=tilbud" className="btn btn-outline-light">
                Be om tilbud
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Utviklingsstripe — rett under hero-en, som avtalt. */}
      <UnderConstructionBanner />

      {/* 2. TJENESTER I ÉN LINJE — besoekende ser med en gang hva vi gjoer. */}
      <nav aria-label="Tjenester" className="border-b border-line">
        <div className="mx-auto flex max-w-[var(--page-max)] flex-col gap-3 px-6 py-6 md:flex-row md:items-center md:gap-10 md:px-10">
          <span className="label shrink-0 text-muted">Tjenester</span>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 md:gap-x-8">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/tjenester/${s.slug}`} className="link-line inline-block py-2 text-[0.9375rem] text-charcoal">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 3. HOLDNING — én stor setning, slik firmaet faktisk jobber. */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-40">
        <div className="grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="label text-muted">Vår tilnærming</p>
          </Reveal>
          <Reveal delay={100} className="md:col-span-9">
            <p className="t-statement">
              Vi er spesielt opptatt av detaljene som ikke alltid er synlige
              når prosjektet er ferdig — oppbygging, lufting, tetting,
              materialvalg og gode overganger.{" "}
              <span className="text-muted">
                Det er der jobben avgjøres, og det er det som gir et hus lang
                levetid.
              </span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* 4. DET VI GJOER — redaksjonelt bildeoppsett med de ekte bildene. */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 pb-24 md:px-10 md:pb-40">
        <div className="mb-12 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <h2 className="display t-xl">Det vi gjør.</h2>
          </Reveal>
          <Reveal delay={100} className="md:col-span-4 md:col-start-9">
            <p className="text-muted">
              Vi tar oppdrag der vi kan følge jobben hele veien, fra første
              befaring til siste kontroll.
            </p>
            <Link href="/tjenester" className="mt-4 inline-flex items-center gap-2 text-[0.9375rem]">
              <span className="link-line">Alle tjenester</span>
              <Arrow />
            </Link>
          </Reveal>
        </div>

        {/* Rad 1: terrassen over hele bredden. */}
        <ServiceFigure
          slug="terrasse-og-uterom"
          index={3}
          aspect="aspect-[4/5] sm:aspect-[16/9]"
          sizes="(min-width: 1408px) 1328px, 100vw"
        />

        {/* Rad 2: to staaende bilder, forskjoevet i hoeyde. */}
        <div className="mt-20 grid gap-20 md:mt-32 md:grid-cols-12 md:gap-8">
          <ServiceFigure
            slug="fasade"
            index={4}
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="md:col-span-5"
          />
          <ServiceFigure
            slug="vinduer-og-dorer"
            index={5}
            aspect="aspect-[3/4]"
            sizes="(min-width: 768px) 45vw, 100vw"
            className="md:col-span-6 md:col-start-7 md:mt-40"
            delay={120}
          />
        </div>

        {/* Rad 3: innvendig + tjenestene som ennaa ikke har bilde. */}
        <div className="mt-20 grid gap-16 md:mt-32 lg:grid-cols-12 lg:gap-8">
          <ServiceFigure
            slug="innvendig"
            index={6}
            aspect="aspect-[4/5]"
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="lg:col-span-7"
          />
          <div className="lg:col-span-4 lg:col-start-9 lg:self-end">
            <Reveal>
              <p className="label text-muted">Også</p>
            </Reveal>
            <ul className="mt-4 border-t border-line">
              {textOnly.map((s) => (
                <Reveal as="li" key={s.slug} className="border-b border-line">
                  <Link href={`/tjenester/${s.slug}`} className="group flex items-start justify-between gap-6 py-6">
                    <div>
                      <h3 className="display text-[1.75rem] leading-tight">{s.title}</h3>
                      <p className="mt-2 text-muted">{s.lede}</p>
                    </div>
                    <span className="mt-2 shrink-0 transition-transform duration-500 group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. SLIK JOBBER VI — lys graa flate, fem steg paa linje. */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <Reveal>
            <h2 className="display t-xl">Slik jobber vi.</h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-5">
            {processSteps.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 90} className="border-t border-charcoal/20 pt-6">
                <span aria-hidden className="display block text-[2.75rem] text-charcoal/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="display mt-8 text-[1.5rem] leading-tight">{s.t}</h3>
                <p className="mt-3 text-muted">{s.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. DET SOM IKKE VISES — den ene moerke seksjonen. */}
      <section className="bg-night text-paper">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <h2 className="display t-xl">
                Det som <span className="serif-accent">ikke</span> vises.
              </h2>
            </Reveal>
            <Reveal delay={100} className="max-w-md lg:col-span-4 lg:col-start-9">
              <p className="text-paper/80">
                De viktigste beslutningene på et byggeprosjekt tas før
                overflaten kommer på. Vi bruker tid der.
              </p>
            </Reveal>
          </div>
          <ul className="mt-16 grid border-l border-t border-paper/15 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
            {craftDetails.map((d, i) => (
              <Reveal
                as="li"
                key={d.k}
                delay={i * 90}
                className="flex min-h-[15rem] flex-col border-b border-r border-paper/15 p-6 md:p-8"
              >
                <span aria-hidden className="label text-paper/60">{String(i + 1).padStart(2, "0")}</span>
                <div className="mt-12 md:mt-16">
                  <h3 className="display text-[1.75rem] leading-tight">{d.k}</h3>
                  <p className="mt-3 text-paper/80">{d.b}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. PRISESTIMAT */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-40">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <h2 className="display t-xl max-w-[14ch]">Lurer du på hva prosjektet kan koste?</h2>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <div className="bg-surface p-6 md:p-10">
              <ol className="divide-y divide-line">
                {[
                  "Beskriv arbeidet linje for linje.",
                  "Få et veiledende prisestimat basert på størrelse, løsninger og opplysningene du legger inn.",
                  "Endelig pris avtales etter befaring. Estimatet er ikke bindende."
                ].map((t, i) => (
                  <li key={t} className="grid grid-cols-[2.25rem_1fr] py-4 first:pt-0">
                    <span className="label pt-1 text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
              <Link href="/prisestimat" className="btn btn-dark mt-8">
                Beregn pris
                <span className="btn-arrow"><Arrow /></span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. HAANDVERKET BAK — om firmaet, prosjekter og omtaler. Ingen
          oppdiktede prosjekter eller omtaler: tomme tilstander er aerlige. */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-5">
              <h2 className="display t-lg max-w-[16ch]">Håndverket bak Tømrer Kawiche.</h2>
            </Reveal>
            <div className="grid gap-12 sm:grid-cols-2 sm:gap-8 lg:col-span-6 lg:col-start-7">
              <Reveal delay={80}>
                <p>
                  Tømrer Kawiche er bygget rundt nøye utførelse, praktiske
                  løsninger og arbeid som er ment å vare. Bak firmaet står
                  Gabriel Kawiche — som tar oppdrag der han kan følge jobben
                  hele veien, fra første befaring til siste kontroll.
                </p>
                <Link href="/om-oss" className="mt-5 inline-flex items-center gap-2 text-[0.9375rem]">
                  <span className="link-line">Om Tømrer Kawiche</span>
                  <Arrow />
                </Link>
              </Reveal>
              <Reveal delay={160}>
                <p className="label text-muted">Prosjekter og omtaler</p>
                <p className="mt-3 text-muted">
                  Vi jobber nå med å samle og publisere ferdige prosjekter fra
                  Bergen og omegn, og legger ut kundeomtaler etter hvert som de
                  kommer inn. Ta gjerne kontakt for referanser i mellomtiden.
                </p>
                <Link href="/kontakt" className="mt-5 inline-flex items-center gap-2 text-[0.9375rem]">
                  <span className="link-line">Be om referanser</span>
                  <Arrow />
                </Link>
              </Reveal>
            </div>
          </div>
          {hasRealProjects ? (
            <div className="mt-20">
              <FeaturedProjectsMosaic projects={featured} />
            </div>
          ) : null}
        </div>
      </section>

      {/* 9. AVSLUTNING — fotografi over hele bredden. */}
      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-night text-paper">
        <Image
          src="/videos/hero-poster.jpg"
          alt=""
          fill
          sizes="100vw"
          className="-z-10 object-cover"
          style={{ objectPosition: "50% 70%" }}
        />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-night/85 via-night/40 to-night/20" />
        <div aria-hidden className="grain absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-[var(--page-max)] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <h2 className="display t-xl max-w-[14ch]">Har du et prosjekt i tankene?</h2>
          </Reveal>
          <Reveal delay={120} className="mt-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-md text-paper/85">
              Send en kort beskrivelse, så tar vi kontakt for befaring eller
              tilbud.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/kontakt?type=tilbud" className="btn btn-light">
                Start forespørsel
                <span className="btn-arrow"><Arrow /></span>
              </Link>
              <Link href="/prisestimat" className="btn btn-outline-light">
                Få prisestimat
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
