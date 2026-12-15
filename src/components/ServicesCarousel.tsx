"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { services } from "@/data/services";

/**
 * Tjeneste-karusell paa forsiden.
 *
 * OPPSETT (ovenfra og ned): sentrert overskrift og ingress, saa én rad med
 * forrige-pil — prikker — neste-pil, og under den bildene paa rad.
 * Bildet i midten er det aktive. Paa nettbrett og PC er naboene skalert
 * ned, slik at det aktive bildet faar hovedrollen. Paa mobil er alle like
 * store, og en bit av neste bilde stikker inn fra siden.
 *
 * TEKNIKK: vanlig vannrett rulling med scroll-snap (ingen bibliotek).
 * Sveip, styreflate og piltaster virker derfor som i nettleseren ellers.
 * Aktivt bilde regnes ut fra hvilket bilde som ligger naermest midten.
 * Ingen autoavspilling, ingen uendelig loekke.
 */

/** Rekkefoelge og etiketter etter eiers oenske (des. 2026). */
const ORDER: Array<{ slug: string; label: string }> = [
  { slug: "terrasse-og-uterom", label: "Terrasse & uterom" },
  { slug: "fasade", label: "Fasade" },
  { slug: "tilbygg", label: "Tilbygg" },
  { slug: "rehabilitering", label: "Rehabilitering" },
  { slug: "vinduer-og-dorer", label: "Vinduer & dører" },
  { slug: "innvendig", label: "Innvendig arbeid" }
];

const slides = ORDER.map((o) => ({
  ...o,
  service: services.find((s) => s.slug === o.slug)!
}));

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

export default function ServicesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const slideEls = () =>
    Array.from(trackRef.current?.querySelectorAll<HTMLElement>("[data-slide]") ?? []);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    const el = slideEls()[i];
    if (!track || !el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({
      left: el.offsetLeft + el.offsetWidth / 2 - track.clientWidth / 2,
      behavior: reduce ? "auto" : "smooth"
    });
  }, []);

  // Aktivt bilde = det som ligger naermest midten av sporet.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    const update = () => {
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
      setActive(best);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(Math.min(slides.length - 1, active + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(Math.max(0, active - 1));
    }
  };

  return (
    <section aria-labelledby="tjenester-tittel" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-[var(--page-max)] px-6 text-center md:px-10">
        <h2 id="tjenester-tittel" className="display t-xl mx-auto max-w-[16ch]">
          Små jobber og store prosjekter.
        </h2>
        <p className="mx-auto mt-5 max-w-[26rem] text-[1.0625rem] leading-relaxed text-muted md:mt-6">
          Fra en ny trapp på terrassen til et større tilbygg. Vi hjelper deg
          med tømrerarbeid i Bergen, Nordhordland og omegn.
        </p>
      </div>

      {/* Kontroller: forrige — prikker — neste. Over bildene. */}
      <div className="mx-auto mt-12 flex max-w-[var(--page-max)] items-center justify-between px-3 md:mt-16 md:px-7">
        <button
          type="button"
          onClick={() => goTo(Math.max(0, active - 1))}
          disabled={active === 0}
          aria-label="Forrige tjeneste"
          aria-controls="tjeneste-spor"
          className="carousel-btn"
        >
          <span className="carousel-btn-face">
            <Chevron dir="prev" />
          </span>
        </button>

        <div className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-2.5">
          {slides.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Vis ${s.label}`}
              aria-current={i === active ? "true" : undefined}
              className="carousel-dot-hit"
            >
              <span className={`carousel-dot ${i === active ? "is-active" : ""}`} />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(Math.min(slides.length - 1, active + 1))}
          disabled={active === slides.length - 1}
          aria-label="Neste tjeneste"
          aria-controls="tjeneste-spor"
          className="carousel-btn"
        >
          <span className="carousel-btn-face">
            <Chevron dir="next" />
          </span>
        </button>
      </div>

      {/* Sporet. Sidepolstringen gjoer at foerste og siste bilde ogsaa kan
          staa i midten. Bredden paa et bilde ligger i --slide-w. */}
      <div
        id="tjeneste-spor"
        ref={trackRef}
        role="region"
        aria-roledescription="karusell"
        aria-label="Tjenester"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="carousel-track mt-8 md:mt-12"
      >
        {slides.map((s, i) => {
          const isActive = i === active;
          const d = i - active;
          // Naboene krymper rundt sitt eget midtpunkt. Uten forskyvning
          // ville det blitt store hull mellom dem; denne trekker hvert
          // nabobilde inn mot det aktive (brukes bare fra md, se CSS).
          const shift = d === 0 ? 0 : -Math.sign(d) * (2 * Math.abs(d) - 1) * 21;
          return (
            <div
              key={s.slug}
              data-slide
              style={{ ["--shift" as string]: `${shift}%` }}
              className={`carousel-slide ${isActive ? "is-active" : ""}`}
              aria-roledescription="lysbilde"
              aria-label={`${i + 1} av ${slides.length}: ${s.label}`}
            >
              <Link
                href={`/tjenester/${s.slug}`}
                onClick={(e) => {
                  // Et trykk paa et nabobilde flytter det til midten i
                  // stedet for aa aapne siden.
                  if (!isActive) {
                    e.preventDefault();
                    goTo(i);
                  }
                }}
                onFocus={() => !isActive && goTo(i)}
                className="carousel-media block"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  {s.service.image ? (
                    <Image
                      src={s.service.image}
                      alt={s.service.imageAlt ?? s.label}
                      fill
                      sizes="(min-width: 768px) 26rem, 80vw"
                      className="object-cover"
                      style={{ objectPosition: s.service.imagePosition ?? "center" }}
                    />
                  ) : (
                    <div aria-hidden className="absolute inset-0" style={{ background: s.service.gradient }} />
                  )}
                  {/* Svak skygge oeverst, bare nok til at den lille
                      etiketten er lesbar paa lyse bilder. */}
                  <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
                  <span className="carousel-label absolute inset-x-0 top-4 text-center text-paper">
                    {s.label}
                  </span>
                </div>
              </Link>

              {/* Bildetekst — bare synlig paa det aktive bildet. */}
              <div className="carousel-caption" aria-hidden={!isActive}>
                <h3 className="display text-[1.25rem] leading-tight md:text-[1.375rem]">
                  {s.service.title}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{s.service.lede}</p>
                <Link
                  href={`/tjenester/${s.slug}`}
                  tabIndex={isActive ? 0 : -1}
                  className="mt-4 inline-flex items-center gap-2 text-[0.9375rem] text-charcoal"
                >
                  <span className="link-line">Les mer</span>
                  <Chevron dir="next" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
