# Fonts

Ingen fontfiler trengs her. Begge skriftene lastes via `next/font` i
`src/app/layout.tsx`, som laster dem ned ved bygg og serverer dem fra
nettstedets eget domene (ingen forespørsler til Google fra besøkende):

- **Sorts Mill Goudy** — overskrifter (`--font-display`)
- **Instrument Sans** — brødtekst (`--font-body`), SIL Open Font License

Mono-teksten (små versaler, etiketter) bruker systemets monospace.
