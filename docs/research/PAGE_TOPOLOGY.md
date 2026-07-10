# Our Way of Skating — Page Topology

Route scope: `/our-way-of-skating` only. Shared `MainLayout`, `SidebarNav`, `MobileNav`, language display, routing, global font, and `WeChatModal` are immutable.

1. `WayHero` — 100svh yellow grid entry, giant two-line title, one pixel skateboard graphic, scroll exit parallax.
2. `WayOpeningStatement` — red/orange 100svh definition; title, Chinese statement, then English support appear in sequence.
3. `SkatingPhilosophy` — red long-scroll sticky manifesto; six lines activate one by one and drive six real-photo/pixel visual states.
4. `ExperienceShowcase` — cream grid long-scroll stage; one dominant image/content panel with 01–06 index, no equal-weight six-card grid.
5. `DefinesSummon` — blue title field followed by three poster-scale People / Space / Culture cards with large imagery/icons and short bilingual copy.
6. `DifferenceStack` — cream/yellow title lead-in followed by four sticky stacked cards; later cards cover earlier cards.
7. `CommunityCTA` — red community close with one primary CTA and “Book your session” as a secondary text link.
8. `SummonBrandFooter` — cream grid footer with large animated pixel skateboard/motion trail echoing the Hero.

Desktop interaction model: native scroll + GSAP ScrollTrigger for pinned/highlight/swap/stack motion. Mobile: normal document flow, short reveals, no long pins. Reduced motion: all content visible, no scrubbing/pinning.
