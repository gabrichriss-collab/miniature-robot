"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/**
 * Rolig inntoning naar et element kommer inn i bildet.
 *
 * - variant "up":    tekst/blokker glir 24 px opp og toner inn.
 * - variant "image": bildet aapner seg fra en innfelt ramme (clip-path)
 *                    mens bildet inni gaar fra 108 % til 100 %.
 *
 * Skjer ÉN gang per element — ingen parallax, ingen gjentakelse naar man
 * ruller opp igjen. Ved prefers-reduced-motion viser CSS-en alt med en
 * gang (se .rv i globals.css). Uten JavaScript er innholdet synlig, fordi
 * skjult tilstand bare settes etter at komponenten er montert.
 */
export default function Reveal({
  children,
  variant = "up",
  delay = 0,
  className = "",
  style,
  as: Tag = "div"
}: {
  children: ReactNode;
  variant?: "up" | "image";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "section" | "figure" | "p" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<"idle" | "out" | "in">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Allerede synlig ved lasting? Da animeres det inn med en gang.
    setState("out");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      data-rv={state}
      className={`rv rv-${variant} ${className}`}
      style={{ ...style, transitionDelay: state === "in" ? `${delay}ms` : "0ms" }}
    >
      {children}
    </Tag>
  );
}
