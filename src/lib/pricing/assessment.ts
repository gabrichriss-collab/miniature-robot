/**
 * Poster som ALDRI skal prises automatisk — de vurderes etter befaring.
 *
 * Klientsikker: her ligger bare mønstre og kundevendt tekst, ingen
 * priser, timer eller oppskrifter. Både søket i nettleseren og
 * serveren bruker de samme reglene, slik at det kunden ser og det
 * serveren regner ut alltid stemmer overens.
 *
 * Hvorfor egne regler for takterrasse og takvindu: ordene inneholder
 * «terrasse» og «vindu», og søket ville ellers ha priset dem som en
 * vanlig terrasse på bakken eller et vindu i vegg. Det er ulike jobber
 * (membran, tetting, bæring, beslag, utveksling i sperrer).
 */

export const ASSESSMENT_NOTE = "Pris vurderes etter befaring.";

export type AssessmentRule = {
  /** Katalogposten søket skal lande på. Må finnes i PRICE_DB uten arbeidsnøkkel. */
  catalogueName: string;
  /** Kundevendt forklaring. */
  note: string;
  /** Mønster mot normalisert tekst (små bokstaver, kun bokstaver/tall/mellomrom). */
  pattern: RegExp;
};

export const ASSESSMENT_RULES: AssessmentRule[] = [
  {
    catalogueName: "Takterrasse",
    note: "Takterrasse vurderes etter befaring — tetting, isolasjon og bæring må sjekkes.",
    // «på (et) …tak(et)» — krever ordet tak, også i sammensetninger som
    // «garasjetaket». «terrasse på et hus» og «på bakken» treffer ikke.
    pattern: /\btak ?terr?ass|\bterr?ass\w* (på|paa|oppå|oppaa) (et |ett )?\S*tak(et|ene)?\b|\bomvendt tak/
  },
  {
    catalogueName: "Takvindu",
    note: "Takvindu vurderes etter befaring — beslag, tekking og eventuell utveksling i sperrene.",
    pattern: /\btak ?vind(u|au)|\bvelux|\bovenlys|\boverlys|\bskylight/
  }
];

/** Samme normalisering som søket bruker. */
export function normalizeForRules(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-zæøå0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Regelen teksten treffer, om noen. */
export function matchAssessmentRule(text: string): AssessmentRule | undefined {
  const t = normalizeForRules(text);
  if (!t) return undefined;
  return ASSESSMENT_RULES.find((r) => r.pattern.test(t));
}
