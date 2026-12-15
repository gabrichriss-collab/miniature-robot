import Link from "next/link";
import { projects } from "@/data/projects";
import FeaturedProjectsMosaic from "@/components/FeaturedProjectsMosaic";
import ServicesSlider from "@/components/ServicesSlider";
import UnderConstructionBanner from "@/components/UnderConstructionBanner";
import HeroVideo from "@/components/HeroVideo";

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

export default function Home() {
  const featured = projects.slice(0, 4);
  const hasRealProjects = projects.length > 0;

  return (
    /* data-theme="white": forsiden bruker det nye hvite designsystemet
       (se globals.css). Fase 1 — undersidene folger etter godkjenning. */
    <div data-theme="white" className="bg-paper text-charcoal">
      {/* 1. HERO */}
      <section data-hero className="relative -mt-24 flex h-[calc(100svh+3rem)] w-full items-end overflow-hidden bg-night text-paper lg:h-[calc(100svh+6rem)]">
        {/* Grunnlag: tre-gradienten. Synes bare et kort oeyeblikk mens
            stillbildet laster, og er reserve hvis bildet ikke kommer.
            Lyskilden er forankret i PROSENT (78%/22%), ikke som en vinkel,
            slik at den varme enden holder seg paa plass i alle formater. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(125% 95% at 78% 20%, #8a7357 0%, #6a5741 22%, #453a2b 46%, #262219 72%, #15160f 100%)"
          }}
        />

        {/* Bakgrunnsfilm (skog ovenfra) med stillbilde foran.
            Se HeroVideo.tsx for redusert bevegelse, treg mobil og pause. */}
        <HeroVideo />

        {/* Skyggelag. Retningsbestemt: tyngst nede der overskriften staar,
            lett oppe slik at hero-en ikke blir unoedig moerk. Vignetten
            legger til den lille optiske fallen mot hjoernene som skiller et
            fotografert motiv fra en flat CSS-gradient. */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(10,10,10,0.78) 0%, rgba(10,10,10,0.34) 34%, rgba(10,10,10,0.12) 62%, rgba(10,10,10,0.3) 100%), radial-gradient(118% 88% at 50% 38%, transparent 42%, rgba(10,10,10,0.42) 100%)"
          }}
        />

        {/* Kornlag — ligger over baade bilde og skygge slik at de to
            smelter sammen til én flate i stedet for to. */}
        <div aria-hidden className="grain absolute inset-0" />
        {/* Innhold. Tre soner, som i referansen:
            1. Midt: kort intro til høyre, stående på en tynn linje som går
               over hele bredden. Linja deler bildet i to og gir hero-en et
               rolig, redaksjonelt rammeverk.
            2. Nede til venstre: overskriften.
            3. Nede til høyre: én lys knapp med pil.
            På mobil stables det: intro over linja, overskrift, så knapp. */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[var(--page-max)] flex-col px-6 pb-12 pt-28 md:px-10 md:pb-16 lg:pt-36">
          <div className="flex flex-1 flex-col justify-center">
            <p className="rise rise-1 max-w-[24rem] text-[0.9375rem] leading-snug text-paper/85 md:ml-auto md:text-base">
              <span className="font-semibold text-paper">
                Vi er spesielt opptatt av detaljene som ikke alltid er synlige
                når prosjektet er ferdig — oppbygging, lufting, tetting,
                materialvalg og gode overganger.
              </span>{" "}
              Det er der jobben avgjøres, og det er det som gir et hus lang
              levetid.
            </p>
            <div aria-hidden className="rise rise-2 mt-6 h-px w-full bg-paper/30 md:mt-8" />
          </div>

          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <h1 className="headline rise rise-2 text-[clamp(2.5rem,5.8vw,5.25rem)] leading-[0.95]">
              Vi bygger i tre.
            </h1>
            <Link
              href="/prisestimat"
              className="group rise rise-3 inline-flex shrink-0 items-center gap-4 bg-paper px-5 py-3 text-[0.875rem] text-charcoal press hover:bg-paper/85 md:mb-2"
            >
              Få prisestimat
              <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Utviklingsstripe — rett etter hero-en, ingen luft imellom.
          Den groenne stripen er overgangen fra det moerke, fotografiske
          hero-en til de hvite innholdsflatene under. */}
      <UnderConstructionBanner />

      {/* 2. FEATURED REAL PROJECT — only if a real project exists */}
      {hasRealProjects && featured[0] ? (
        <section className="relative overflow-hidden bg-night text-paper">
          <Link
            href={`/prosjekter/${featured[0].slug}`}
            className="group block"
          >
            <div
              className="relative flex min-h-[70svh] w-full items-end overflow-hidden"
            >
              <div
                aria-hidden
                className="absolute inset-0 transition-transform duration-[1400ms] ease-swoop group-hover:scale-[1.03]"
                style={{
                  background: featured[0].gradient,
                  backgroundImage: featured[0].heroImage
                    ? `url(${featured[0].heroImage}), ${featured[0].gradient}`
                    : featured[0].gradient,
                  backgroundSize: "cover",
                  backgroundPosition: featured[0].heroImagePosition ?? "center"
                }}
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
              <div className="relative z-10 mx-auto flex w-full max-w-[var(--page-max)] flex-col gap-8 px-6 py-20 md:flex-row md:items-end md:justify-between md:px-10 md:py-28">
                <div>
                  <p className="eyebrow text-paper/75">Utvalgt prosjekt</p>
                  <h2 className="section-title mt-4">
                    {featured[0].title}
                  </h2>
                  <p className="mt-3 text-paper/80">
                    {featured[0].category} · {featured[0].location}
                  </p>
                  {featured[0].shortDescription ? (
                    <p className="mt-6 max-w-xl text-paper/85">
                      {featured[0].shortDescription}
                    </p>
                  ) : null}
                </div>
                <span className="eyebrow uline self-end text-paper">
                  Se prosjekt →
                </span>
              </div>
            </div>
          </Link>
        </section>
      ) : null}

      {/* 4. SERVICES — Multiform-inspired horizontal slider.
          Hvit flate: fotografiene er det eneste fargede paa flaten. */}
      <section className="bg-paper py-24 md:py-36">
        <div className="mx-auto mb-12 flex max-w-[var(--page-max)] flex-col gap-6 px-6 md:mb-16 md:flex-row md:items-end md:justify-between md:px-10">
          <div>
            <h2 className="section-title">
              Det vi gjør.
            </h2>
          </div>
          <Link href="/tjenester" className="uline eyebrow self-start text-charcoal md:self-auto">
            Alle tjenester →
          </Link>
        </div>
        <ServicesSlider />
      </section>

      {/* 5. SELECTED PROJECTS — lys graa flate skiller den fra
          tjenestene over. Var svart; naa er den ene moerke seksjonen
          lenger ned ("Det som ikke vises") nok. */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <div className="mb-12 flex items-end justify-between md:mb-16">
            <div>
              <h2 className="section-title">
                Utvalgt arbeid.
              </h2>
            </div>
            {hasRealProjects ? (
              <Link href="/prosjekter" className="uline eyebrow text-charcoal">
                Alle prosjekter →
              </Link>
            ) : null}
          </div>
          {hasRealProjects ? (
            <FeaturedProjectsMosaic projects={featured} />
          ) : (
            <div className="border-t border-charcoal/15 pt-10 md:grid md:grid-cols-12 md:gap-10 md:pt-12">
              <p className="eyebrow text-muted md:col-span-4">
                Prosjektbilder legges ut fortløpende
              </p>
              <div className="mt-6 md:col-span-7 md:col-start-6 md:mt-0">
              <p className="lede">
                Vi jobber nå med å samle og publisere ferdige prosjekter fra
                Bergen og omegn. Ta gjerne kontakt for
                referanser i mellomtiden.
              </p>
              <Link
                href="/kontakt"
                className="uline mt-8 inline-block eyebrow text-charcoal"
              >
                Be om referanser →
              </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. PRICE ESTIMATOR CTA */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-10 md:col-start-2">
            <h2 className="section-title max-w-[16ch]">
              Lurer du på hva prosjektet kan koste?
            </h2>
            <p className="lede mt-6 md:mt-8">
              Beskriv arbeidet linje for linje, så gir vi deg et veiledende
              prisestimat basert på prosjektets størrelse, valgte løsninger og
              opplysningene du legger inn. Estimatet er ikke bindende — endelig
              pris avtales etter befaring.
            </p>
            <Link
              href="/prisestimat"
              className="group mt-10 inline-flex min-h-[48px] items-center gap-3 border border-charcoal px-7 py-4 eyebrow text-charcoal press hover:bg-charcoal hover:text-paper"
            >
              Beregn pris
              <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. SLIK JOBBER VI — hvert steg staar paa en tynn linje med et
          lite nummer, som i en arkitekttegning. Ingen bokser. */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="section-title">
                Slik jobber vi.
              </h2>
            </div>
          </div>
          <ol className="grid gap-x-10 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
            {processSteps.map((s, i) => (
              <li key={s.t} className="border-t border-line pt-6">
                <span aria-hidden className="eyebrow text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="headline mt-4 text-[1.75rem] leading-tight md:text-[2rem]">{s.t}</h3>
                <p className="mt-3 max-w-[34ch] text-muted">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8. CRAFTSMANSHIP / DETAILS — den ene moerke, atmosfaeriske
          seksjonen paa forsiden. Holdes moerk med vilje: den gir rytme
          mellom de hvite flatene og peker tilbake paa hero-en. */}
      <section className="bg-night text-paper">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <h2 className="section-title">
                Det som ikke vises.
              </h2>
              <p className="mt-6 max-w-md text-paper/80 md:mt-8">
                De viktigste beslutningene på et byggeprosjekt tas før
                overflaten kommer på. Vi bruker tid der.
              </p>
            </div>
            <ul className="md:col-span-8 grid gap-10 md:grid-cols-2">
              {craftDetails.map((d, i) => (
                <li key={d.k} className="border-t border-paper/20 pt-8">
                  <h3 className="headline text-[1.75rem] leading-tight md:text-[2rem]">{d.k}</h3>
                  <p className="mt-3 text-paper/80">{d.b}</p>
                </li>
              ))}
            </ul>
          </div>
          {/* TODO: ADD REAL DETAIL PHOTOGRAPHS (close-ups of joints, flashing, transitions) — drop under public/images/details/ and render a small grid here */}
        </div>
      </section>

      {/* 9. ABOUT PREVIEW */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-10 md:col-start-2">
            <h2 className="section-title max-w-[18ch]">
              Håndverket bak Tømrer Kawiche.
            </h2>
            <p className="lede mt-6 md:mt-8">
              Tømrer Kawiche er bygget rundt nøye utførelse, praktiske
              løsninger og arbeid som er ment å vare. Bak firmaet står
              Gabriel Kawiche — som tar oppdrag der han kan følge jobben
              hele veien, fra første befaring til siste kontroll.
            </p>
            <Link
              href="/om-oss"
              className="uline mt-10 inline-block eyebrow text-charcoal"
            >
              Om Tømrer Kawiche →
            </Link>
          </div>
        </div>
      </section>

      {/* 10. REVIEWS — empty state until real testimonials */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-32">
          <div className="mb-10 flex items-end justify-between md:mb-12">
            <div>
              <h2 className="section-title">
                Ord fra kundene.
              </h2>
            </div>
          </div>
          {/* TODO: ADD REAL CUSTOMER TESTIMONIALS — replace this empty state with a two- or three-column quote grid once verified reviews are collected */}
          <div className="border-t border-charcoal/15 pt-10 md:grid md:grid-cols-12 md:gap-10 md:pt-12">
            <p className="eyebrow text-muted md:col-span-4">
              Vi samler omtaler fra kunder
            </p>
            <p className="lede mt-6 md:col-span-7 md:col-start-6 md:mt-0">
              Vi legger ut kundeomtaler etter hvert som de kommer inn. Ta
              gjerne kontakt for å få referanser fra tidligere prosjekter.
            </p>
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <h2 className="section-title max-w-[14ch]">
              Har du et prosjekt i tankene?
            </h2>
            <p className="lede mt-6">
              Send en kort beskrivelse, så tar vi kontakt for befaring eller
              tilbud.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/kontakt?type=tilbud"
              className="group inline-flex min-h-[48px] items-center gap-3 border border-charcoal bg-charcoal px-7 py-4 eyebrow text-paper press hover:bg-transparent hover:text-charcoal"
            >
              Start forespørsel
              <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
                →
              </span>
            </Link>
            <Link
              href="/prisestimat"
              className="group inline-flex min-h-[44px] items-center gap-3 eyebrow text-charcoal"
            >
              <span className="uline">Få prisestimat</span>
              <span aria-hidden className="transition-transform duration-500 ease-swoop group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
