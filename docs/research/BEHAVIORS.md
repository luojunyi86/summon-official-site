# Units.gr Behavior Notes

## Observed Behaviors
- Desktop uses a fixed left rail. Content scrolls in the right pane with a consistent cream page background.
- Hero is static media with a dark overlay and centered copy. CTA is a black rounded pill with arrow icon.
- Keyword strips use horizontal marquee motion.
- Main sections alternate large rounded image panels and saturated color blocks.
- Cards have very large border radii on desktop and smaller radii on mobile.
- Mobile removes the left rail and stacks content into a narrow single-column sequence.

## Implemented Behaviors
- Kept existing SUMMON fixed side navigation and mobile menu.
- Added CSS-only marquee loops for service keywords.
- Preserved booking interaction through `openWechat`.
- Kept route links for space and community sections.
- Added responsive one-column layout under `980px` and tighter mobile sizing under `540px`.

## Known Deviations
- The original Google map is not cloned directly; SUMMON uses venue imagery instead.
- Original custom fonts (`Aeonik Pro`, `Bunch`) are approximated with the project's existing Arial/Helvetica stack because licensed font files were not available locally.
