# WayHero Specification
- Target: `src/components/our-way/WayHero.tsx`
- Interaction: load reveal + scroll-driven exit.
- Layout: 100svh, yellow 28px grid, 2px black border, 26px radius, 14px route-local margin.
- Copy: fixed lines “Our way” / “of skating”; small “SUMMON — ANSWER THE CALL” and “SCROLL TO ENTER”.
- Type: `clamp(76px,10vw,150px)`, 0.84 line-height, safe inset 32–48px; mobile three lines with `clamp(58px,18vw,92px)`.
- Visual: one large pixel skateboard/trail, not scattered tiles.
- Motion: y/clip reveal, 100ms line stagger; exit y -8vh and visual opposite translation. Reduced motion shows final state.
