# Hero-film

Bakgrunnsfilmen i hero-en paa forsiden. Brukes av `src/components/HeroVideo.tsx`.

| Fil | Storrelse | Brukes til |
| --- | --- | --- |
| `hero-720.mp4` | 1280x720, ca. 1,6 MB | smale skjermer (mobil) |
| `hero-1080.webm` | 1920x1080, ca. 2,8 MB | brede skjermer |
| `hero-1080.mp4` | 1920x1080, ca. 3,4 MB | brede skjermer, reserve for Safari |
| `hero-poster.jpg` | 1920x1080 | stillbilde foer filmen starter, og ved redusert bevegelse |

Kilde: Shutterstock-klipp 4051972133 (4K, 12,8 s). Krever gyldig lisens for bruk paa nettside.
Laget med ffmpeg: de siste 1,5 s er tonet over i starten slik at loekka er soemloes,
lyden er fjernet, H.264 CRF 31 / VP9 CRF 46, `+faststart`.
