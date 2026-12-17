import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        /* --- Hvitt designsystem (des. 2026) -------------------------
           Fargene ligger som CSS-variabler i globals.css (:root), og
           Tailwind leser dem herfra. Da finnes hver farge bare ett sted,
           og opasitet virker som vanlig (f.eks. text-charcoal/80).

           paper    – hovedbakgrunn, hvit. 80–90 % av innholdsflatene.
           charcoal – hovedtekst og hovedknapper.
           surface  – lys graa flate. Sparsomt: skille seksjoner, kort,
                      skjemaomraader.
           line     – hairlines, skillelinjer, rammer.
           muted    – sekundaertekst. 5,8:1 mot hvitt (WCAG AA).
           forest   – dyp groenn aksent. Svaert sparsomt.
           night    – moerke, atmosfaeriske seksjoner. */
        paper: "rgb(var(--c-paper) / <alpha-value>)",
        charcoal: "rgb(var(--c-charcoal) / <alpha-value>)",
        surface: "rgb(var(--c-surface) / <alpha-value>)",
        line: "rgb(var(--c-line) / <alpha-value>)",
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        forest: "rgb(var(--c-forest) / <alpha-value>)",
        night: "rgb(var(--c-night) / <alpha-value>)",

        /* --- Gamle, varme farger ---------------------------------
           Ikke bruk dem i nye komponenter. */
        /* ink og bone peker naa paa det hvite systemet (korrigering
           des. 2026), slik at alle undersider — ogsaa prisestimatet —
           faar samme hvite flate og samme tekstfarge som forsiden uten
           at logikken i komponentene roeres. */
        ink: "rgb(var(--c-charcoal) / <alpha-value>)",
        bone: "rgb(var(--c-paper) / <alpha-value>)",
        stone: "#c9c4bc",
        char: "#1a1a1a",
        moss: "#3a3e35",
        rust: "#8a4a2f",
        // Bunntekstens flate. Var #7a7570, som ga 2,46:1 for de minste
        // etikettene (text-bone/65) og 3,26:1 for lenketeksten — under
        // WCAG AA paa 4,5:1. Fargen var ikke til aa redde med opasitet:
        // selv 100 % bone naadde bare 3,67:1 mot den gamle verdien.
        // #3c3833 er den varme graatonen moerknet til alle nivaaene
        // klarer AA med margin (svakeste er bone/65 paa 4,91:1), og den
        // er fortsatt tydelig lysere enn ink saa bunnteksten beholder
        // sitt eget plan. Brukes kun her.
        fog: "#3c3833"
      },
      fontFamily: {
        display: ["var(--font-display)", "Sorts Mill Goudy", "Cormorant Garamond", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"]
      },
      letterSpacing: {
        tightest: "-0.04em",
        wider2: "0.18em",
        widest2: "0.32em"
      },
      transitionTimingFunction: {
        swoop: "cubic-bezier(0.7, 0, 0.2, 1)",
        // Symmetrisk inn/ut for menysekvensen. swoop er vektet mot
        // slutten og foeles rask i avgangen; denne gir langsom avgang,
        // jevn bevegelse og kontrollert ankomst — som kreves naar
        // bevegelsen varer 800 ms og faktisk skal ses.
        menu: "cubic-bezier(0.65, 0, 0.35, 1)"
      }
    }
  },
  plugins: []
};

export default config;
