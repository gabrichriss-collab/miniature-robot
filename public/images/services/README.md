# Service card photographs

Real photographs used by the six service cards in the home
`ServicesSlider`. When a file is missing, the card gracefully falls
back to the wood-tone gradient — the layout does not break.

## Required files

Drop each image at the matching filename below. **The mapping is
enforced by `src/data/services.ts` — do not swap the files.**

| Filename | Belongs to | Alt text |
|---|---|---|
| `rehabilitering.jpg` | Rehabilitering | Rehabilitering av trehus med stillas og utskifting av kledning |
| `tilbygg.jpg` | Tilbygg | Moderne tilbygg i tre med store glassdører og terrasse |
| `tomrer-kawiche-terrasse.jpg` | Terrasse & uterom | Ny terrasse i tre med spilerekkverk og planter |
| `tomrer-kawiche-fasade.jpg` | Fasade | Fasade med brun stående trekledning, vindu og plantekasse i tre |
| `tomrer-kawiche-vinduer-dorer.jpg` | Vinduer & dører | Soverom med høye vinduer i tre og utsikt mot skogen |
| `tomrer-kawiche-innvendig.jpg` | Innvendig | Lys stue med grå sofa, plante og rundt sidebord i tre |

## Format notes

- Source format: **JPEG** at ~2000 px on the long side, ~85 % quality.
  `next/image` re-encodes to WebP / AVIF automatically at request
  time, so you don't need to convert.
- The card container is portrait (`3 / 4`) — landscape source images
  crop from the centre by default (`object-position: center`). If a
  particular photograph needs a different focal point, set
  `imagePosition` on the service entry in `src/data/services.ts`
  (e.g. `"50% 30%"`).
- No layout shift: the card sets `aspect-ratio: 3/4` and the image
  uses `fill` — the reserved box is always the correct size.
- LCP: the first card is `priority`, the rest are lazy.
