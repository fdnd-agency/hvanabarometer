# HVANA Calder Mobile — opdracht voor Claude Code

## Doel
Bouw een `section` voor de HVANA-site met een Calder-achtige **mobile** van de
letters H · V · A · N · A die aan dunne draden hangt en rustig wiegt.
Stijl: Scandinavisch modernisme (strak, veel wit, eerlijk materiaal) × gravitational
(zwevend & in balans). De mobile is bij het laden **verborgen** en verschijnt pas
wanneer de gebruiker op een knop klikt — met een val-/landanimatie, daarna een
oneindige zachte schommeling en wind-reactie op de muis.

## Trigger & gedrag
- Pagina laadt: knop zichtbaar, mobile verborgen (geen layout-shift).
- Klik op knop → mobile verschijnt: eerst tekenen de draden zich, dan vallen de
  letters één voor één met een bounce op hun plek.
- Na de intro: elke tak en letter schommelt oneindig (sine, yoyo), licht uit fase.
- Muis over de mobile → de bovenste arm en takken draaien zacht mee, als een briesje;
  muis eraf → veert elastisch terug naar neutraal.
- Nog een klik op de knop → mobile verdwijnt weer (toggle).
- `prefers-reduced-motion: reduce` → toon statisch, geen schommeling/val.

## Stack
- Vanilla HTML/CSS/JS, geen build-stap.
- GSAP 3 (core). Geen plugins nodig.
  `https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js`
- Classnames in het Engels. Kleuren via custom properties.
- Typografie (`font-family`, `font-size` van de letters) laat je over aan de
  gebruiker z'n eigen schaal; de `font-size` in de SVG hieronder is enkel een
  werkende default — pas 'm aan je type-systeem aan.

