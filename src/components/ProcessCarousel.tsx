"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/**
 * «Slik jobber vi» som sentrert karusell.
 *
 * Dette er den sentrerte karusellen som tidligere viste tjenestene
 * (stort aktivt bilde i midten, mindre naboer, smaa prikker, diskrete
 * piler, sveip paa mobil) — naa brukt til de fem stegene i en kundereise.
 *
 * RULLESTYRT (inspirert av Legora aOS): seksjonen er hoeyere enn
 * skjermen, og karusellen staar fast (position: sticky) mens man ruller
 * gjennom den. Hvor langt man har kommet avgjoer hvilket steg som er
 * aktivt. Ruller man tilbake, gaar stegene tilbake.
 *
 * INGEN SCROLL-KAPRING: vi leser bare av rulleposisjonen (passiv lytter
 * + requestAnimationFrame). Ingen hjul- eller beroeringshendelser stoppes,
 * ingen snapping av siden. Steget regnes ut fra posisjonen hver gang, saa
 * rask rulling og inngang midt i seksjonen gir riktig steg.
 *
 * SYNKRONISERT: piler, prikker, trykk paa et nabobilde og sveip flytter
 * siden til riktig sted for det steget. Da stemmer rulleposisjon og
 * karusell alltid overens.
 *
 * Uten JavaScript, og ved redusert bevegelse, er det en vanlig karusell
 * (ingen festing, ingen rullestyring) — alt innhold er fortsatt der.
 *
 * Ingen synlige tall, ingen dekorative streker eller bokser, ingen lenker.
 */

type Stage = {
  label: string;
  t: string;
  b: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

/* Bildene er nettstedets eksisterende fotografier. De illustrerer steget;
   de er ikke presentert som kundeprosjekter. */
const STAGES: Stage[] = [
  {
    label: "Befaring",
    t: "Vi kommer på befaring.",
    b: "Vi ser på prosjektet sammen med deg, lytter til ønskene dine og vurderer hvilke muligheter som finnes.",
    image: "/images/services/tomrer-kawiche-fasade.jpg",
    imageAlt: "Fasade med brun stående trekledning, vindu og plantekasse i tre"
  },
  {
    label: "Løsning",
    t: "Vi finner en god løsning.",
    b: "Du får råd om materialer, utførelse og praktiske valg, med forklaringer på hva vi anbefaler og hvorfor.",
    image: "/images/services/tomrer-kawiche-vinduer-dorer.jpg",
    imageAlt: "Rom med høye vinduer i tre og utsikt mot skogen"
  },
  {
    label: "Tilbud",
    t: "Du får et skriftlig tilbud.",
    b: "Vi beskriver arbeidet og kostnadene, slik at du har et tydelig grunnlag før du bestemmer deg.",
    image: "/videos/hero-poster.jpg",
    imageAlt: "Skog sett ovenfra",
    imagePosition: "50% 60%"
  },
  {
    label: "Utførelse",
    t: "Vi utfører arbeidet.",
    b: "Du får vite hvordan arbeidet er planlagt. Hvis noe uventet dukker opp underveis, tar vi det opp med deg før vi går videre med endringer som krever avklaring.",
    image: "/images/services/tomrer-kawiche-terrasse.jpg",
    imageAlt: "Terrasse i tre med spilerekkverk og planter",
    imagePosition: "62% center"
  },
  {
    label: "Gjennomgang",
    t: "Vi går gjennom resultatet.",
    b: "Når arbeidet er ferdig, går vi som hovedregel gjennom det sammen med deg og overleverer dokumentasjonen som er avtalt.",
    image: "/images/services/tomrer-kawiche-innvendig.jpg",
    imageAlt: "Lys stue med sofa, plante og sidebord i tre"
  }
];

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      className={`h-3.5 w-3.5 ${dir === "prev" ? "-scale-x-100" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ProcessCarousel() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // "on" = rullestyrt. Settes foerst i nettleseren (og aldri ved
  // redusert bevegelse), slik at serveren alltid sender den enkle varianten.
  const [scrollMode, setScrollMode] = useState(false);
  const userSwipe = useRef(false);

  const slideEls = () =>
    Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** Midtstill bilde i i sporet. */
  const centerSlide = useCallback((i: number) => {
    const track = trackRef.current;
    const el = slideEls()[i];
    if (!track || !el) return;
    track.scrollTo({
      left: el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2,
      behavior: reduceMotion() ? "auto" : "smooth"
    });
  }, []);

  /** Siden-posisjonen (y) som tilsvarer midten av steg i. */
  const stageY = (i: number) => {
    const outer = outerRef.current;
    if (!outer) return null;
    const r = outer.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    if (total <= 0) return null;
    return window.scrollY + r.top + ((i + 0.5) / STAGES.length) * total;
  };

  /** Manuell navigasjon. I rullemodus flyttes siden, og karusellen foelger. */
  const goTo = useCallback(
    (i: number) => {
      const next = Math.max(0, Math.min(STAGES.length - 1, i));
      if (scrollMode) {
        const y = stageY(next);
        if (y !== null) {
          window.scrollTo({ top: y, behavior: "smooth" });
          return;
        }
      }
      centerSlide(next);
      setActive(next);
    },
    [scrollMode, centerSlide]
  );

  // Velg modus.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setScrollMode(!mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // RULLEMODUS: aktivt steg fra sidens rulleposisjon.
  useEffect(() => {
    if (!scrollMode) return;
    const outer = outerRef.current;
    if (!outer) return;
    let raf = 0;
    const update = () => {
      const r = outer.getBoundingClientRect();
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
  }, [scrollMode]);

  // RULLEMODUS: naar steget endres, glir karusellen til det.
  useEffect(() => {
    if (scrollMode) centerSlide(active);
  }, [active, scrollMode, centerSlide]);

  // Sporet: finn bildet naermest midten. I vanlig modus blir det aktivt
  // med en gang. I rullemodus, etter et sveip, flyttes siden dit.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    let settle = 0;
    const nearest = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      slideEls().forEach((el, i) => {
        const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    };
    const onScroll = () => {
      if (!scrollMode) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => setActive(nearest()));
        return;
      }
      if (!userSwipe.current) return;
      window.clearTimeout(settle);
      settle = window.setTimeout(() => {
        userSwipe.current = false;
        const y = stageY(nearest());
        if (y !== null) window.scrollTo({ top: y, behavior: "smooth" });
      }, 140);
    };
    const markUser = () => {
      userSwipe.current = true;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) userSwipe.current = true;
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    track.addEventListener("touchstart", markUser, { passive: true });
    track.addEventListener("wheel", onWheel, { passive: true });
    return () => {
      track.removeEventListener("scroll", onScroll);
      track.removeEventListener("touchstart", markUser);
      track.removeEventListener("wheel", onWheel);
      cancelAnimationFrame(raf);
      window.clearTimeout(settle);
    };
  }, [scrollMode]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <section
      aria-labelledby="prosess-tittel"
      data-scroll={scrollMode ? "on" : "off"}
      className="process bg-paper"
    >
      <div className="mx-auto max-w-[var(--page-max)] px-6 pt-20 text-center md:px-10 md:pt-28">
        <p className="kicker">Slik jobber vi</p>
        <h2 id="prosess-tittel" className="display t-section mx-auto mt-3 max-w-[16ch] md:mt-4">
          Fra første prat til ferdig jobb.
        </h2>
        <p className="mx-auto mt-4 max-w-[28rem] text-[1.0625rem] leading-relaxed text-muted md:mt-5">
          Ingen hus er helt like. Derfor begynner vi med å forstå hva du ønsker å
          få til, før vi finner ut hvordan arbeidet best kan gjennomføres.
        </p>
      </div>

      {/* Ytre del: hoey i rullemodus (se .process-scroll i globals.css). */}
      <div ref={outerRef} className="process-scroll">
        <div className="process-sticky">
          {/* Kontroller: forrige — prikker — neste. */}
          <div className="mx-auto flex w-full max-w-[var(--page-max)] items-center justify-between px-3 md:px-7">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Forrige steg"
              aria-controls="prosess-spor"
              className="carousel-btn"
            >
              <span className="carousel-btn-face">
                <Chevron dir="prev" />
              </span>
            </button>

            <div className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-2.5">
              {STAGES.map((s, i) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Vis ${s.label.toLowerCase()}`}
                  aria-current={i === active ? "step" : undefined}
                  className="carousel-dot-hit"
                >
                  <span className={`carousel-dot ${i === active ? "is-active" : ""}`} />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === STAGES.length - 1}
              aria-label="Neste steg"
              aria-controls="prosess-spor"
              className="carousel-btn"
            >
              <span className="carousel-btn-face">
                <Chevron dir="next" />
              </span>
            </button>
          </div>

          <div
            id="prosess-spor"
            ref={trackRef}
            role="region"
            aria-roledescription="karusell"
            aria-label="Slik jobber vi"
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="carousel-track mt-6 md:mt-8"
          >
            {STAGES.map((s, i) => {
              const isActive = i === active;
              const d = i - active;
              const shift = d === 0 ? 0 : -Math.sign(d) * (2 * Math.abs(d) - 1) * 21;
              return (
                <div
                  key={s.label}
                  data-slide
                  style={{ ["--shift" as string]: `${shift}%` }}
                  className={`carousel-slide ${isActive ? "is-active" : ""}`}
                  aria-roledescription="lysbilde"
                  aria-label={s.label}
                  aria-current={isActive ? "step" : undefined}
                >
                  <div
                    className={`carousel-media ${isActive ? "" : "cursor-pointer"}`}
                    onClick={() => !isActive && goTo(i)}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface md:aspect-[4/5]">
                      <Image
                        src={s.image}
                        alt={s.imageAlt}
                        fill
                        sizes="(min-width: 768px) 26rem, 80vw"
                        className="object-cover"
                        style={{ objectPosition: s.imagePosition ?? "center" }}
                      />
                      <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
                      <span className="carousel-label absolute inset-x-0 top-4 text-center text-paper">
                        {s.label}
                      </span>
                    </div>
                  </div>

                  <div className="carousel-caption" aria-hidden={!isActive}>
                    <h3 className="display text-[1.375rem] leading-tight md:text-[1.625rem]">{s.t}</h3>
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted md:text-[1rem]">{s.b}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
