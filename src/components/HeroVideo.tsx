"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * Bakgrunnsfilm i hero-en paa forsiden (skog sett ovenfra).
 *
 * LAG (nederst til oeverst)
 * 1. Stillbilde (hero-poster.jpg) — vises med en gang og er det alle ser
 *    foer filmen har startet. Er ogsaa det eneste som vises ved redusert
 *    bevegelse eller sparemodus for data.
 * 2. Filmen — monteres foerst i nettleseren, og bare hvis brukeren ikke
 *    har bedt om redusert bevegelse og ikke er paa en treg/sparsom
 *    forbindelse. Den tones inn foerst naar den faktisk spiller, saa det
 *    blir ingen svart blink mens den laster.
 *
 * FILENE (public/videos/)
 * - hero-720.mp4   1280x720, ca. 1,6 MB — smale skjermer (mobil)
 * - hero-1080.webm 1920x1080, ca. 2,8 MB — brede skjermer, moderne nettlesere
 * - hero-1080.mp4  1920x1080, ca. 3,4 MB — brede skjermer, reserve (Safari)
 * Alle er uten lyd, 11,4 s, og klippet slik at slutten toner over i
 * starten, saa loekka ikke hopper.
 *
 * TILGJENGELIGHET
 * WCAG 2.2.2 krever at bevegelse som varer over 5 s kan stoppes. Derfor
 * finnes en pauseknapp nederst til hoeyre — usynlig til den faar
 * tastaturfokus. Filmen pauser ogsaa av
 * seg selv naar hero-en er rullet ut av syne, for aa spare batteri.
 */
export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);

  // Skal filmen i det hele tatt vises?
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const slow =
      conn?.saveData === true || /(^|-)2g$/.test(conn?.effectiveType ?? "");
    const update = () => setAllowed(!mq.matches && !slow);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Pause naar hero-en ikke er synlig.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(v);
    return () => io.disconnect();
  }, [allowed]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (inView && !userPaused) {
      v.play().catch(() => {
        /* Autoplay blokkert (f.eks. stroemsparing paa iOS): stillbildet
           blir staaende, som er helt greit. */
      });
    } else {
      v.pause();
    }
  }, [allowed, inView, userPaused]);

  return (
    <>
      <div aria-hidden className="absolute inset-0">
        <Image
          src="/videos/hero-poster.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {allowed ? (
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              visible ? "opacity-100" : "opacity-0"
            }`}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            disablePictureInPicture
            poster="/videos/hero-poster.jpg"
            onPlaying={() => setVisible(true)}
          >
            <source
              src="/videos/hero-720.mp4"
              type="video/mp4"
              media="(max-width: 900px)"
            />
            <source src="/videos/hero-1080.webm" type="video/webm" />
            <source src="/videos/hero-1080.mp4" type="video/mp4" />
          </video>
        ) : null}
      </div>

      {allowed ? (
        // Knappen er SKJULT for mus og berøring (eiers ønske: ingen synlig
        // pauseknapp i hero-en). Den finnes fortsatt for tastatur- og
        // skjermleserbrukere og dukker opp når den får fokus med Tab —
        // WCAG 2.2.2 krever at bevegelse over 5 s kan stoppes. Redusert
        // bevegelse i systemet gir uansett bare stillbildet.
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-20 md:bottom-4">
          <div className="mx-auto flex max-w-[var(--page-max)] justify-end px-6 md:px-10">
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-pressed={userPaused}
              className="sr-only pointer-events-auto font-mono text-[0.6rem] uppercase tracking-[0.14em] text-paper focus-visible:not-sr-only focus-visible:min-h-[44px] focus-visible:bg-night/60 focus-visible:px-4 focus-visible:py-3 focus-visible:outline focus-visible:outline-1 focus-visible:outline-paper/60"
            >
              {userPaused ? "Spill av film" : "Pause film"}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
