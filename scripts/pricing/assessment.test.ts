/**
 * Trinn B, punkt 1–3:
 *  1. Linjer vi ikke kan prise forsvinner ikke — de merkes «vurderes etter
 *     befaring».
 *  2. Takterrasse og takvindu prises aldri som vanlig terrasse / vindu.
 *  3. Kundens PDF viser ikke timeforbruk eller timerate.
 *
 *   npm test
 */

import { strict as assert } from "node:assert";
import { test } from "node:test";
import { readFileSync } from "node:fs";

import { classifyLine } from "../../src/server/pricing/assessment";
import { ASSESSMENT_NOTE, ASSESSMENT_RULES, matchAssessmentRule } from "../../src/lib/pricing/assessment";
import { PRICE_DB } from "../../src/server/pricing/catalogue-source";
import { buildPublicCatalogue, resolveCatalogueId } from "../../src/server/pricing/catalogue";
import { findBestMatch } from "../../src/lib/fuzzyMatch";
import { toCustomerEstimate } from "../../src/server/pricing/toCustomerEstimate";
import type { EstimateLine } from "../../src/server/pricing/calculateEstimate";

const entry = (name: string) => {
  const e = resolveCatalogueId(name);
  assert.ok(e, `katalogposten «${name}» finnes ikke`);
  return e!;
};

/* ── 1. Ingen stille null ─────────────────────────────────────── */

test("BEFARING: katalogtreff uten arbeidsmodell blir «vurderes etter befaring»", () => {
  for (const name of ["Taktekking (takstein)", "Takrenner", "Rekkverk m/ glass", "Takterrasse", "Takvindu"]) {
    const c = classifyLine(entry(name), name, undefined, 1);
    assert.equal(c?.kind, "assessment", name);
  }
  const c = classifyLine(entry("Taktekking (takstein)"), "takstein", undefined, 80);
  assert.ok(c?.kind === "assessment");
  if (c?.kind === "assessment") {
    assert.equal(c.label, "Taktekking (takstein)");
    assert.equal(c.unit, "m²");
    assert.equal(c.note, ASSESSMENT_NOTE);
  }
});

test("BEFARING: fritekst uten treff i prislista forsvinner ikke", () => {
  const c = classifyLine(undefined, "Bygge pizzaovn i hagen", "stk", 1);
  assert.ok(c?.kind === "assessment");
  if (c?.kind === "assessment") {
    assert.equal(c.label, "Bygge pizzaovn i hagen");
    assert.equal(c.unit, "stk");
  }
});

test("BEFARING: helt tom rad gir ingenting", () => {
  assert.equal(classifyLine(undefined, "   ", "m²", 5), null);
  assert.equal(classifyLine(undefined, undefined, undefined, 5), null);
});

test("BEFARING: vanlige poster prises fortsatt", () => {
  for (const [name, text] of [
    ["Bygging av terrasse (standard)", "terrasse 36 m²"],
    ["Montering vindu (standard)", "bytte vindu"],
    ["Utvendig kledning", "ny kledning"]
  ]) {
    assert.equal(classifyLine(entry(name), text, undefined, 10)?.kind, "priced", name);
  }
});

test("BEFARING: kundesvaret tar med linja, merker den og holder den utenfor summen", () => {
  const engine: Array<EstimateLine & { requestId: string }> = [
    { requestId: "t", workItemKey: "terraceComplete", label: "Bygging av terrasse (standard)", unit: "m²", quantity: 36 }
  ];
  const req = [
    { id: "t", quantity: 36, unit: "m²" },
    { id: "r", quantity: 80, unit: "m²" }
  ];
  const without = toCustomerEstimate(req.slice(0, 1), engine, "standard");
  const withRoof = toCustomerEstimate(req, engine, "standard", [
    { requestId: "r", label: "Taktekking (takstein)", unit: "m²", quantity: 80, note: ASSESSMENT_NOTE }
  ]);

  const roof = withRoof.lines.find((l) => l.id === "r");
  assert.ok(roof, "linja forsvant");
  assert.equal(roof!.requiresAssessment, true);
  assert.equal(roof!.laborExVat, 0);
  assert.equal(roof!.materialExVat, 0);
  assert.equal(roof!.pendingNote, ASSESSMENT_NOTE);
  assert.equal(withRoof.hasAssessmentLines, true);
  assert.equal(withRoof.hasPricedLines, true);
  assert.equal(withRoof.lines.find((l) => l.id === "t")!.requiresAssessment, false);
  // Summen er nøyaktig den samme — taket er ikke gjettet inn, og ikke trukket fra.
  assert.deepEqual(withRoof.scenarios, without.scenarios);
  assert.equal(without.hasAssessmentLines, false);
});

test("BEFARING: bare befaringslinjer gir ingen prislinjer — UI viser forklaring, ikke 0 kr", () => {
  const dto = toCustomerEstimate([{ id: "r", quantity: 80, unit: "m²" }], [], "standard", [
    { requestId: "r", label: "Taktekking (takstein)", unit: "m²", quantity: 80, note: ASSESSMENT_NOTE }
  ]);
  assert.equal(dto.hasPricedLines, false);
  assert.equal(dto.hasAssessmentLines, true);
  assert.equal(dto.lines.length, 1);
});

test("BEFARING: befaringslinjer lekker ikke interne felter", () => {
  const dto = toCustomerEstimate([{ id: "r", quantity: 1, unit: "stk" }], [], "none", [
    { requestId: "r", label: "Takvindu", unit: "stk", quantity: 1, note: "x" }
  ]);
  const json = JSON.stringify(dto);
  for (const k of ["workItemKey", "laborHoursPerUnit", "hourlyRate", "totalLaborHours", "price\""]) {
    assert.ok(!json.includes(k), `${k} lekket`);
  }
});

/* ── 2. Takterrasse og takvindu ───────────────────────────────── */

test("TAKTERRASSE: prises aldri som vanlig terrasse — heller ikke om nettleseren sender terrasseposten", () => {
  const terrace = entry("Bygging av terrasse (standard)");
  for (const text of [
    "takterrasse",
    "Ny takterrasse 20 m²",
    "terrasse på taket",
    "terrasse på tak",
    "terrasse på et tak",
    "terrasse på garasjetaket",
    "terrasse oppå garasjetaket",
    "omvendt tak"
  ]) {
    const c = classifyLine(terrace, text, "m²", 20);
    assert.equal(c?.kind, "assessment", text);
  }
});

test("TAKVINDU: prises aldri som vindu i vegg", () => {
  const win = entry("Montering vindu (standard)");
  for (const text of ["takvindu", "bytte takvindu", "2 stk Velux", "nytt ovenlys"]) {
    assert.equal(classifyLine(win, text, "stk", 1)?.kind, "assessment", text);
  }
});

test("SØK: takterrasse og takvindu lander på befaringspostene", () => {
  const cat = buildPublicCatalogue();
  const cases: Array<[string, string]> = [
    ["takterrasse", "Takterrasse"],
    ["terrasse på taket", "Takterrasse"],
    ["omvendt tak", "Takterrasse"],
    ["takvindu", "Takvindu"],
    ["bytte takvindu", "Takvindu"],
    ["velux", "Takvindu"]
  ];
  for (const [q, want] of cases) {
    const m = findBestMatch(q, cat);
    assert.equal(m?.name, want, q);
    assert.equal(m?.priceable, false, q);
  }
});

test("SØK: vanlig terrasse og vindu treffer fortsatt riktig", () => {
  const cat = buildPublicCatalogue();
  assert.equal(findBestMatch("terrasse", cat)?.name, "Bygging av terrasse (standard)");
  assert.equal(findBestMatch("bytte vindu", cat)?.name, "Montering vindu (standard)");
  assert.equal(findBestMatch("terrassebord", cat)?.name, "Terrassebord — kun montering");
  // «tak» står inni «kontakt» — skal fortsatt ikke utløse noe.
  assert.equal(matchAssessmentRule("kontakt"), undefined);
  assert.equal(matchAssessmentRule("terrasse ved huset"), undefined);
});

test("KATALOG: hver befaringsregel har en katalogpost uten arbeidsnøkkel", () => {
  for (const r of ASSESSMENT_RULES) {
    const e = PRICE_DB.find((x) => x.name === r.catalogueName);
    assert.ok(e, `mangler katalogpost ${r.catalogueName}`);
    assert.equal(e!.workItemKey, undefined, r.catalogueName);
  }
});

test("TAKTERRASSE: vanlige terrasser med «på» i teksten prises fortsatt", () => {
  const terrace = entry("Bygging av terrasse (standard)");
  for (const text of [
    "terrasse på et hus",
    "terrasse på bakken",
    "terrasse på baksiden",
    "terrasse på 30 m²",
    "terrasse på stakittsiden"
  ]) {
    assert.equal(classifyLine(terrace, text, "m²", 30)?.kind, "priced", text);
  }
});

test("BEFARING: halvskrevet fritekst uten mengde gir ingen befaringsmelding", () => {
  // Kunden skriver fortsatt — ingen treff ennå, og ingen mengde.
  assert.equal(classifyLine(undefined, "terr", "m²", 0), null);
  assert.equal(classifyLine(undefined, "te", "m²", 5), null);
  // Med mengde og et ord som ikke finnes i lista → befaring.
  assert.equal(classifyLine(undefined, "pizzaovn", "stk", 1)?.kind, "assessment");
  // Et tydelig katalogtreff uten arbeidsmodell vises selv uten mengde.
  assert.equal(classifyLine(entry("Taktekking (takstein)"), "takstein", "m²", 0)?.kind, "assessment");
  // Takterrasse vises med en gang — intensjonen er tydelig.
  assert.equal(classifyLine(undefined, "takterrasse", "m²", 0)?.kind, "assessment");
});

/* ── 3. PDF uten timer og timerate ────────────────────────────── */

test("PDF: kundens dokument viser ikke timeforbruk eller timerate", () => {
  const src = readFileSync("src/server/pricing/estimatePdfDoc.tsx", "utf8");
  for (const forbidden of [
    "totalLaborHours",
    "laborHours",
    "hourlyRateExVat",
    "formatHours",
    "kr/t",
    ">Timer<"
  ]) {
    assert.ok(!src.includes(forbidden), `PDF-en refererer fortsatt «${forbidden}»`);
  }
});

test("PDF: befaringslinjer merkes og forklares i dokumentet", () => {
  const src = readFileSync("src/server/pricing/estimatePdfDoc.tsx", "utf8");
  assert.match(src, /Vurderes etter befaring/);
  const route = readFileSync("src/app/api/prisestimat/pdf/route.ts", "utf8");
  assert.match(route, /classifyLine\(/, "PDF-ruten bruker samme regel som /api/estimate");
});
