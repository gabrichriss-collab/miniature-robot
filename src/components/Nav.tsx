"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import HamburgerOverlay from "./HamburgerOverlay";
import MenuMark from "./MenuMark";

/**
 * Pages whose top section is a dark hero. On these, the nav starts with
 * light (paper) contents over the hero and flips to dark (charcoal) once
 * the user scrolls onto the white page body. Everywhere else, the nav is
 * always dark since the page background is bone from the top.
 */
const DARK_HERO_ROUTES = new Set<string>(["/"]);

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  /** Har hero-en (forsidens film) passert under headeren? */
  const [pastHero, setPastHero] = useState(false);

  const hasDarkHero = DARK_HERO_ROUTES.has(pathname ?? "/");

  /* FORSIDEN HAR TRE TILSTANDER (etter eiers referanse):
       1. Øverst (ikke scrollet): ingen flate, ingen kant — bare ordmerke
          og lenker rett på filmen. Hero-en får hele skjermen.
       2. Scrollet, men fortsatt over hero-en: den kjente røykglass-
          headeren kommer inn.
       3. Forbi hero-en: hvit flate med mørk tekst og en tynn linje
          under (hvitt designsystem, des. 2026).
     Alle andre sider beholder oppførselen de hadde. */
  const atHeroTop = hasDarkHero && !scrolled && !open;
  const overHero = hasDarkHero && scrolled && !pastHero && !open;
  const overDark = (hasDarkHero && !pastHero) || open;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // Hero-en er merket med data-hero. Den regnes som passert når
      // bunnen har gått under headerens underkant.
      const hero = document.querySelector("[data-hero]");
      const header = document.querySelector("header");
      if (!hero || !header) {
        setPastHero(true);
        return;
      }
      setPastHero(
        hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  const textColor = overDark ? "text-paper" : "text-charcoal";
  /* Over hero-en loeftes lenkene fra 80 % til 90 % bone. Maalt kontrast mot
     glassflaten paa det lyseste punktet i gradienten var 4,40:1 ved 80 %,
     saa vidt under WCAG AA (4,5:1) for smaa versaler; 90 % gir 5,1:1.
     Aa gjoere glasset moerkere i stedet ville gjort det til en moerk bjelke
     fremfor en gjennomskinnelig flate. */
  const linkColor = overHero || atHeroTop
    ? "text-paper/90 hover:text-paper"
    : overDark
      ? "text-paper/80 hover:text-paper"
      : "text-charcoal/80 hover:text-charcoal";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500 ease-swoop ${
          open || atHeroTop
            ? "border-transparent bg-transparent"
            : overHero
              ? "glass glass-edge"
              : scrolled
                ? "border-line bg-paper/95 backdrop-blur-md"
                : "border-line bg-transparent"
        }`}
      >
        {/*
          Mobil og nettbrett (<lg): Prisestimat venstre, ordmerke midt,
          menymerke hoeyre. Desktop (lg+): flex-rad — ordmerke venstre,
          nav hoeyre, noeyaktig som foer.

          Ordmerket stod tidligere ABSOLUTT sentrert paa mobil. Etter at
          det ble lagt paa en linje (des. 2026) er det for bredt til det
          paa 360 px, saa det staar naa i flyten og sentreres i rommet
          mellom Prisestimat-knappen og menymerket. Se ordmerket under.

          Paa lg gir justify-between ordmerke venstre / nav hoeyre.
        */}
        <div className="relative mx-auto flex h-14 max-w-[var(--page-max)] items-center justify-between px-6 lg:h-[4.5rem] lg:px-10">
          {/* Prisestimat — VENSTRE kolonne paa mobil og nettbrett.

              Stylingen er GJENOPPRETTET noeyaktig slik den var i 77fbe8c,
              foer headerarbeidet: heldekkende flate, px-4 py-3, 0,6rem
              versaler, press, og invertering over hero-en. Ingenting av
              utseendet er endret.

              Understreken kom IKKE fra selektorlekkasje. Den var en
              bevisst endring jeg gjorde i #54, der jeg byttet den
              heldekkende flaten mot en hairline fordi briefen da ba om
              at knappen ikke skulle veie tyngre enn ordmerket. Den
              avveiningen er naa omgjort. */}
          <Link
            href="/prisestimat"
            className={`shrink-0 whitespace-nowrap px-4 py-3 text-[0.6rem] uppercase tracking-[0.14em] press transition-colors duration-500 ease-swoop lg:hidden ${
              overDark ? "bg-paper text-charcoal" : "bg-charcoal text-paper"
            }`}
            style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
          >
            {/* "Faa " vises foerst fra 400 px. Den gjenopprettede knappen er
                131,7 px med det ordet, og et SANT sentrert ordmerke starter
                paa w/2 - 32,15 px. Under ca. 400 px moeter de hverandre:
                maalt -0,3 px paa 375 og -7,8 px paa 360, altsaa faktisk
                overlapp. Terskelen var 360 px fra foer — dette er samme
                mekanisme flyttet, ikke ny styling. */}
              <span className="hidden min-[400px]:inline">Få </span>Prisestimat
          </Link>

          {/* Ordmerke — begge navnene paa EN linje ("Tømrer Kawiche").
              Eier ba om mindre logo og lavere meny (des. 2026).
              Paa mobil staar merket midt i rommet MELLOM Prisestimat-
              knappen og menymerket (flex-1), ikke absolutt sentrert:
              paa en linje er merket ca. 115 px bredt, og paa 360 px ville
              et sant sentrert merke gaatt inn i Prisestimat-knappen.
              Desktop: 1,25rem fra lg og 1,6rem fra xl (var 2,25rem paa to
              linjer). Paa 1024 px er lenkeraden 770 px bred, saa 1,6rem
              ville presset merket helt inntil "Tjenester". */}
          <Link
            href="/"
            aria-label="Tømrer Kawiche — Hjem"
            className={`headline mx-3 flex min-w-0 flex-1 items-baseline justify-center gap-[0.3em] whitespace-nowrap text-[1.05rem] leading-none tracking-tight transition-colors duration-500 ease-swoop sm:text-[1.15rem] lg:mx-0 lg:flex-none lg:shrink-0 lg:justify-start lg:text-[1.25rem] xl:text-[1.6rem] ${textColor}`}
          >
            <span>Tømrer</span>
            <span>Kawiche</span>
          </Link>

          {/* Menymerke — HOEYRE kolonne paa mobil og nettbrett.
              Knappen har ingen egen stoerrelse; den arver 60x44 px fra
              merket, som er hele trykkfeltet. Ingen ramme, ingen flate,
              ingen sirkel — knappen ER streken. */}
          <button
            aria-label={open ? "Lukk meny" : "Åpne meny"}
            aria-expanded={open}
            aria-controls="hovedmeny"
            onClick={() => setOpen((v) => !v)}
            className={`relative z-50 flex shrink-0 items-center transition-colors duration-500 ease-swoop lg:hidden ${textColor}`}
          >
            <MenuMark open={open} />
          </button>

          {/* Desktop inline nav (lg and up) */}
          <nav className="hidden items-center gap-10 lg:flex">
            {[
              ["Tjenester", "/tjenester"],
              ["Prosjekter", "/prosjekter"],
              ["Prisestimat", "/prisestimat"],
              ["Om oss", "/om-oss"],
              ["Kontakt", "/kontakt"]
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className={`eyebrow uline transition-colors duration-500 ease-swoop ${linkColor}`}
              >
                {label}
              </Link>
            ))}
            {/* Den ENE knappen som tar i bruk glasspraaket. Oppaa hero-en
                faar den en roeykfarget fyll i stedet for gjennomsiktig, slik
                at den loefter seg fra fotografiet. Kanten og teksten forblir
                solid hvit — knappen skal bli lettere aa se, ikke svakere.
                "Faa prisestimat" i mobilheaderen beholder sin heldekkende
                flate; den er den viktigste handlingen og skal ikke tones ned. */}
            <Link
              href="/kontakt?type=tilbud"
              className={`group inline-flex items-center gap-3 border px-5 py-3 eyebrow press transition-colors duration-500 ease-swoop ${
                atHeroTop
                  ? "border-paper/70 text-paper hover:bg-paper hover:text-charcoal"
                  : overHero
                  ? "glass border-paper/70 text-paper hover:bg-paper hover:text-charcoal"
                  : overDark
                    ? "border-paper text-paper hover:bg-paper hover:text-charcoal"
                    : "border-charcoal text-charcoal hover:bg-charcoal hover:text-paper"
              }`}
            >
              Be om tilbud
              <span
                aria-hidden
                className="transition-transform duration-500 ease-swoop group-hover:translate-x-0.5"
              >
                →
              </span>
            </Link>
          </nav>
        </div>
      </header>

      <HamburgerOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
