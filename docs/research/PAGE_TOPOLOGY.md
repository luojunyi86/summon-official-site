# Units.gr Clone Topology For SUMMON

## Source
- URL: `https://units.gr/en`
- Desktop viewport captured: `1440x1000`
- Mobile viewport captured: `390x844`
- Reference screenshots: `docs/design-references/units-*.png`

## Page Structure
1. Fixed left navigation with logo, four colored route cards, booking CTA, language/social blocks.
2. Full-viewport rounded hero image with centered white headline, supporting copy, black pill CTA.
3. Location block using a yellow information panel plus a large visual/map panel.
4. Red ticker marquee with service keywords.
5. Large all-inclusive content grid: oversized red intro card, stacked image cards, colored feature cards.
6. Blue ticker marquee.
7. Space/unit description: bordered copy card with icon feature list and paired visual card.
8. Community triptych: image, red copy card, image.
9. Blue "What defines us" strip with arrow icons.
10. Three pixel-grid definition cards.
11. Instagram/gallery strip.
12. Newsletter footer on grid background with oversized logo.

## SUMMON Mapping
- "Student Homes" becomes SUMMON skate/community space.
- "Book your Unit" becomes `Book your Session`.
- Unit amenities become course, safety, event, and community supports.
- Original property photography is replaced with SUMMON venue and 2025 skate day photos.
- Original map is replaced with a local venue/space panel to avoid embedding Google Maps without a configured key.

## Interaction Model
- Navigation: existing React Router links and booking modal.
- Marquees: time-driven CSS animation.
- CTAs: route links or booking modal.
- Mobile: one-column content stack, existing mobile menu, bottom booking CTA.
