# UnitsInspiredHome Specification

## Overview
- Target file: `src/components/sections/UnitsInspiredHome.tsx`
- Styles: `src/styles/index.css`
- Screenshots: `docs/design-references/units-desktop-full.png`, `docs/design-references/units-mobile-full.png`
- Interaction model: static layout plus time-driven marquees and existing click-driven booking modal.

## DOM Structure
- `.units-home`
  - `.units-hero`: full-viewport image, overlay, centered copy, booking button.
  - `.units-location`: yellow copy card and venue image.
  - `.units-marquee`: animated keywords.
  - `.units-living`: intro card, activity image, four service cards.
  - `.units-typical`: copy card with icon list and image card.
  - `.units-community`: image / red copy / image triptych.
  - `.units-defines-header`: blue strip.
  - `.units-defines`: three pixel-grid cards.
  - `.units-instagram`: gallery grid.
  - `.units-footer`: newsletter form, oversized logo, copyright.

## Source Styles
- Background: `rgb(244, 233, 225)`
- Blue: `rgb(0, 114, 227)`
- Yellow: `rgb(255, 178, 0)`
- Orange: `rgb(255, 97, 0)`
- Green: `rgb(0, 170, 60)`
- Purple: `rgb(171, 84, 247)`
- Hero radius: approximately `34px`
- Desktop content inset: right pane begins after fixed left rail.
- Primary heading: extra-heavy, white, centered, line-height near `0.9`.

## SUMMON Assets
- `/photos/summon-events/skate-day-hero.jpg`
- `/photos/summon-events/skate-day-session.jpg`
- `/photos/summon-events/skate-day-community.jpg`
- `/photos/summon-events/new-year-night.jpg`
- `/photos/summon-events/sticker-pack.png`
- `/photos/summon-events/lion-eye-sticker.png`
- Existing `/photos/*.jpg` venue and session photos.

## Responsive Behavior
- Desktop: multi-column blocks matching Units' right-pane composition.
- Tablet below `980px`: all major grids stack to one column.
- Mobile below `540px`: tighter headings, smaller marquee, single-column gallery, bottom spacing for fixed booking CTA.
