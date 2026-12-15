import { MENU_EASE, MENU_ICON_MS } from "@/lib/menuMotion";

/**
 * Menymerke for mobil og nettbrett.
 *
 * LUKKET: pluss (+)        AAPEN: minus (−)
 *
 * To like, tynne streker. Den vannrette ligger stille. Den loddrette
 * dreier 90 grader med klokka og legger seg noeyaktig oppaa den vannrette, slik
 * at plusset glir over til et minus. Ved lukking reises den samme streken
 * opp igjen. Det er de samme to elementene hele veien — ingen bytte av
 * ikon — og en CSS-overgang snur seg midt i bevegelsen ved raske trykk,
 * saa merket kan aldri bli staaende i en ugyldig mellomtilstand.
 *
 * Den vannrette streken staar helt stille; bare den ene streken beveger
 * seg, saa figuren ikke snurrer rundt underveis.
 */
const STROKE_LENGTH_PX = 42;

export default function MenuMark({ open }: { open: boolean }) {
  const transition = `transform ${MENU_ICON_MS}ms ${MENU_EASE}`;
  const stroke: React.CSSProperties = {
    width: `${STROKE_LENGTH_PX}px`,
    height: "1.25px",
    marginLeft: `-${STROKE_LENGTH_PX / 2}px`,
    marginTop: "-0.625px",
    transition
  };
  const cls = "absolute left-1/2 top-1/2 block bg-current motion-reduce:!transition-none";

  return (
    // 44 x 44 px trykkfelt. Ingen ramme, ingen flate, ingen sirkel.
    <span className="relative block h-11 w-11">
      {/* Vannrett strek: staar alltid. */}
      <span aria-hidden className={cls} style={stroke} />
      {/* Loddrett strek: 90 grader (pluss) -> 180 grader (minus). */}
      <span
        aria-hidden
        className={cls}
        style={{ ...stroke, transform: `rotate(${open ? 180 : 90}deg)` }}
      />
    </span>
  );
}
