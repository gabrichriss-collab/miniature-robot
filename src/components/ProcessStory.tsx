"use client";

import { useEffect, useRef, useState } from "react";

/**
 * «Slik jobber vi» som en rolig fortelling styrt av vanlig rulling.
 *
 * Seksjonen er hoey, og innholdet staar fast (position: sticky) mens man
 * ruller gjennom den. Hvor langt man har kommet avgjoer hvilket steg som
 * vises. Stegene byttes i SAMME flate: det gamle toner ut og glir litt
 * opp, det nye toner inn nedenfra. Ingen tall, ingen linjer, ingen
 * fremdriftsindikator — bare typografi.
 *
 * Rullingen er helt vanlig: vi leser bare av posisjonen (passiv lytter +
 * requestAnimationFrame). Ingen hjul- eller beroeringshendelser fanges,
 * ingen snapping. Rask rulling, rulling bakover og inngang midt i
 * seksjonen gir riktig steg fordi steget regnes ut fra posisjonen hver
 * gang, ikke telles opp.
 *
 * Uten JavaScript, og ved redusert bevegelse, vises en vanlig liste med
 * alle fem stegene i stedet (se .story-* i globals.css).
 */

const STAGES = [
  { t: "Vi lytter.", b: "Vi starter med dine behov, ønsker og rammene for prosjektet." },
  { t: "Vi planlegger.", b: "Vi går gjennom løsninger, materialvalg og viktige konstruksjonsdetaljer." },
  { t: "Vi gir tilbud.", b: "Du får en tydelig beskrivelse av arbeidet og et skriftlig tilbud." },
  { t: "Vi bygger.", b: "Vi utfører arbeidet med fokus på kvalitet, kommunikasjon og detaljer." },
  { t: "Vi overleverer.", b: "Vi gjennomgår resultatet og avslutter med avtalt dokumentasjon." }
];

function Heading({ size = "t-xl" }: { size?: string }) {
  return (
    <>
      <p className="text-[0.9375rem] text-muted">Slik jobber vi</p>
      <h2 className={`display ${size} mt-4 max-w-[12ch] md:mt-6`}>
        Fra idé til ferdig resultat.
      </h2>
    </>
  );
}

export default function ProcessStory() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [js, setJs] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    setJs(true);
    const el = scrollRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      if (total <= 0) return;
      const p = Math.min(0.9999, Math.max(0, -r.top / total));
      setActive(Math.floor(p * STAGES.length));
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section aria-label="Slik jobber vi" data-js={js ? "on" : "off"} className="story bg-paper">
      {/* Enkel versjon: uten JavaScript og ved redusert bevegelse. */}
      <div className="story-static mx-auto max-w-[var(--page-max)] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Heading />
          </div>
          <ol className="grid gap-12 lg:col-span-6 lg:col-start-7">
            {STAGES.map((s) => (
              <li key={s.t}>
                <h3 className="display t-lg">{s.t}</h3>
                <p className="mt-3 max-w-[30rem] text-[1.125rem] leading-relaxed text-charcoal/80">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Rulleversjon. Hoeyden gir hvert steg ca. 60 % (PC) eller 45 %
          (mobil) av en skjermhoeyde med rulling. */}
      <div ref={scrollRef} className="story-scroll">
        <div className="story-sticky">
          <div className="mx-auto grid h-full w-full max-w-[var(--page-max)] grid-rows-[auto_1fr] gap-10 px-6 pb-28 pt-24 md:px-10 lg:grid-cols-12 lg:grid-rows-1 lg:items-center lg:gap-8 lg:pb-0 lg:pt-20">
            <div className="lg:col-span-5">
              <Heading size="t-lg" />
            </div>
            <ol className="grid items-center lg:col-span-6 lg:col-start-7">
              {STAGES.map((s, i) => (
                <li
                  key={s.t}
                  className={`story-stage ${i === active ? "is-active" : i < active ? "is-before" : ""}`}
                >
                  <h3 className="display text-[clamp(3rem,1.6rem+5.6vw,7rem)] leading-[0.98]">{s.t}</h3>
                  <p className="mt-5 max-w-[30rem] text-[1.125rem] leading-relaxed text-charcoal/80 md:mt-8 md:text-[1.375rem]">
                    {s.b}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
