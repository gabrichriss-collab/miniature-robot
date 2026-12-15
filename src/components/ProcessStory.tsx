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
  {
    t: "Vi kommer på befaring.",
    b: "Vi ser på prosjektet sammen med deg, lytter til ønskene dine og vurderer hvilke muligheter som finnes."
  },
  {
    t: "Vi finner en god løsning.",
    b: "Du får råd om materialer, utførelse og praktiske valg, med forklaringer på hva vi anbefaler og hvorfor."
  },
  {
    t: "Du får et skriftlig tilbud.",
    b: "Vi beskriver arbeidet og kostnadene, slik at du har et tydelig grunnlag før du bestemmer deg."
  },
  {
    t: "Vi utfører arbeidet.",
    b: "Du får vite hvordan arbeidet er planlagt. Hvis noe uventet dukker opp underveis, tar vi det opp med deg før vi går videre med endringer som krever avklaring."
  },
  {
    t: "Vi går gjennom resultatet.",
    b: "Når arbeidet er ferdig, går vi som hovedregel gjennom det sammen med deg og overleverer dokumentasjonen som er avtalt."
  }
];

function Heading() {
  return (
    <>
      <p className="text-[0.9375rem] text-muted">Slik jobber vi</p>
      <h2 className="display t-section mt-3 max-w-[14ch] md:mt-4">
        Fra første prat til ferdig jobb.
      </h2>
      <p className="mt-4 max-w-[26rem] text-[1rem] leading-relaxed text-muted md:mt-5">
        Ingen hus er helt like. Derfor begynner vi med å forstå hva du ønsker å
        få til, før vi finner ut hvordan arbeidet best kan gjennomføres.
      </p>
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
      <div className="story-static mx-auto max-w-[var(--page-max)] px-6 py-20 md:px-10 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Heading />
          </div>
          <ol className="grid gap-10 lg:col-span-6 lg:col-start-7">
            {STAGES.map((s) => (
              <li key={s.t}>
                <h3 className="display text-[1.75rem] leading-tight md:text-[2.25rem]">{s.t}</h3>
                <p className="mt-2 max-w-[30rem] text-[1.0625rem] leading-relaxed text-charcoal/80">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Rulleversjon. Hoeyden gir hvert steg ca. 60 % (PC) eller 45 %
          (mobil) av en skjermhoeyde med rulling. */}
      <div ref={scrollRef} className="story-scroll">
        <div className="story-sticky">
          <div className="mx-auto grid h-full w-full max-w-[var(--page-max)] content-center gap-10 px-6 pb-20 pt-20 md:px-10 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-0 lg:pt-20">
            <div className="lg:col-span-5">
              <Heading />
            </div>
            <ol className="grid items-center lg:col-span-6 lg:col-start-7">
              {STAGES.map((s, i) => (
                <li
                  key={s.t}
                  className={`story-stage ${i === active ? "is-active" : i < active ? "is-before" : ""}`}
                >
                  <h3 className="display text-[clamp(2.25rem,1.5rem+2.8vw,4.25rem)] leading-[1.02]">{s.t}</h3>
                  <p className="mt-4 max-w-[28rem] text-[1.0625rem] leading-relaxed text-charcoal/80 md:mt-5 md:text-[1.25rem]">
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
