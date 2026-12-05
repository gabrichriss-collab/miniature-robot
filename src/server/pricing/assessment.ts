import "server-only";

/**
 * Avgjør om en kundelinje kan prises automatisk, eller om den skal vises
 * som «Pris vurderes etter befaring».
 *
 * Før ble linjer uten arbeidsnøkkel stille hoppet over: kunden skrev
 * «takstein 80 m²», fikk treff i prislista, og totalen utelot taket uten
 * et ord om det. Nå kommer hver linje enten med en pris eller med en
 * tydelig merknad — aldri som en stille null.
 *
 * Brukes av både /api/estimate og /api/prisestimat/pdf, slik at skjerm og
 * PDF alltid er enige.
 */

import { ASSESSMENT_NOTE, matchAssessmentRule } from "../../lib/pricing/assessment";
import type { PriceEntry } from "./catalogue-source";
import { laborHoursForItem } from "./labor";

export type LineClassification =
  | { kind: "priced"; entry: PriceEntry & { workItemKey: string } }
  | { kind: "assessment"; label: string; unit: string; note: string };

/**
 * @param entry       katalogposten klienten pekte på (kan mangle)
 * @param description kundens egen tekst
 * @param unit        enheten klienten sendte, brukt når posten mangler
 */
export function classifyLine(
  entry: PriceEntry | undefined,
  description: string | undefined,
  unit: string | undefined,
  quantity: number
): LineClassification | null {
  const text = (description ?? "").trim();
  const label = entry?.name ?? text;
  if (!label) return null; // tom rad — ingenting å vise

  // Faste regler vinner over katalogtreff: «takterrasse» skal aldri prises
  // som vanlig terrasse, selv om nettleseren sendte terrasseposten.
  const rule = matchAssessmentRule(`${text} ${entry?.name ?? ""}`);
  if (rule) {
    return {
      kind: "assessment",
      label: text || rule.catalogueName,
      unit: entry?.unit ?? unit ?? "stk",
      note: rule.note
    };
  }

  if (entry?.workItemKey && laborHoursForItem(entry.workItemKey) != null) {
    return { kind: "priced", entry: entry as PriceEntry & { workItemKey: string } };
  }

  // Fritekst uten treff regnes først som en befaringslinje når kunden har
  // fylt inn en mengde. Ellers ville et halvskrevet ord («terr …») blinke
  // «Pris vurderes etter befaring» mens kunden fortsatt skriver.
  if (!entry && (quantity <= 0 || text.length < 3)) return null;

  return {
    kind: "assessment",
    label,
    unit: entry?.unit ?? unit ?? "stk",
    note: ASSESSMENT_NOTE
  };
}
