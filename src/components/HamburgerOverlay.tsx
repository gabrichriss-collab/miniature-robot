"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { MENU_EASE, MENU_REVEAL_MS } from "@/lib/menuMotion";

const items: Array<{ label: string; href: string }> = [
  { label: "Tjenester", href: "/tjenester" },
  { label: "Prosjekter", href: "/prosjekter" },
  { label: "Prisestimat", href: "/prisestimat" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Be om tilbud", href: "/kontakt?type=tilbud" }
];

export default function HamburgerOverlay({
  open,
  onClose,
  toggleRef
}: {
  open: boolean;
  onClose: () => void;
  /** Pluss/minus-knappen i headeren. Fokus holdes mellom den og menyen. */
  toggleRef: React.RefObject<HTMLButtonElement>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  // Lukket meny skal ikke kunne naas med tastatur eller skjermleser,
  // selv mens gardinen fortsatt trekkes opp.
  useEffect(() => {
    if (rootRef.current) rootRef.current.inert = !open;
  }, [open]);

  // Fokus: foerste lenke ved aapning, tilbake til knappen ved lukking.
  useEffect(() => {
    if (open) {
      rootRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      toggleRef.current?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
  }, [open, toggleRef]);

  // Escape lukker. Tab gaar i ring mellom knappen og lenkene i menyen.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !rootRef.current) return;
      const items = [
        toggleRef.current,
        ...Array.from(rootRef.current.querySelectorAll<HTMLElement>("a"))
      ].filter(Boolean) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey
        ? i <= 0 ? items.length - 1 : i - 1
        : i === -1 || i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose, toggleRef]);

  // Innholdet kommer inn mens gardinen er paa vei ned, ikke etterpaa:
  // lenkene kan trykkes med en gang menyen er aapen.
  const itemTransition = (i: number): React.CSSProperties => ({
    opacity: open ? 1 : 0,
    transform: open ? "translateY(0)" : "translateY(1.25rem)",
    transition: `opacity ${open ? 900 : 500}ms ${MENU_EASE}, transform ${open ? 1100 : 600}ms ${MENU_EASE}`,
    transitionDelay: open ? `${450 + i * 70}ms` : "0ms"
  });

  return (
    <div
      ref={rootRef}
      id="hovedmeny"
      aria-hidden={!open}
      className={`fixed inset-0 z-[35] bg-night text-paper motion-reduce:!transition-none ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
      style={{
        // Gardin ovenfra (Mekleriet-referansen): flaten trekkes ned over
        // siden og opp igjen ved lukking, i samme kurve begge veier.
        clipPath: open ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
        transition: `clip-path ${MENU_REVEAL_MS}ms ${MENU_EASE}`
      }}
    >
      {/* z-[35]: over handlingsmenyen nederst (z-30), under headeren
          (z-40) slik at plusset/krysset fortsatt kan trykkes. Foer laa
          begge paa z-30, og handlingsmenyen dekket bunnen av menyen. */}
      <div className="noise relative mx-auto flex h-full max-w-[var(--page-max)] flex-col justify-between px-6 pb-10 pt-20 md:px-10">
        <nav className="grid gap-1">
          {items.map((it, i) => (
            <Link
              key={it.href}
              href={it.href}
              onClick={onClose}
              className="block py-2 motion-reduce:!transition-none"
              style={itemTransition(i)}
            >
              <span className="display text-[clamp(2rem,7vw,3.5rem)] leading-[1.05]">
                {it.label}
              </span>
            </Link>
          ))}
        </nav>

        <div
          className="flex flex-col justify-between gap-8 pt-10 motion-reduce:!transition-none md:flex-row md:items-end"
          style={itemTransition(items.length)}
        >
          <div className="max-w-md">
            <p className="eyebrow mb-3 text-paper/60">Kontakt</p>
            <p className="text-lg text-paper/90">
              kontakt@tomrerkawiche.no
              <br />
              +47 92 12 82 53
            </p>
          </div>
          <div className="max-w-sm text-right">
            <p className="eyebrow mb-3 text-paper/60">Verksted</p>
            <p className="text-lg text-paper/90">
              Uglåsvegen 26
              <br />
              5957 Myking, Norge
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
