# Our Way of Skating — Behaviors

- All complex animations use `gsap.context()` and `ScrollTrigger`; cleanup calls `context.revert()` on component unmount.
- Motion primarily changes `transform` and `opacity`; no `transition: all`.
- `prefers-reduced-motion: reduce` prevents pinning and scroll-scrub animation while retaining content and readable active states.
- Hero title enters line-by-line and moves no more than 10vh on exit. It remains fully inside the rounded frame at 1440×900, 1920×1080, and 390×844.
- Opening Statement reveals title → Chinese copy → English copy.
- Philosophy maps six progress segments to six active text lines and six visuals. Prior lines remain readable but secondary; future lines stay low contrast.
- Experience maps six progress segments to active index, image, color, and copy inside one stage. Mobile displays six large sequential panels.
- Difference cards pin/stack only above the mobile breakpoint; mobile cards remain in normal flow.
- Hover movement is 2–4px for cards and arrows. Keyboard focus uses a visible black outline.
- No component may create viewport-width overflow; all media uses `object-fit: cover` and explicit focal positions.
