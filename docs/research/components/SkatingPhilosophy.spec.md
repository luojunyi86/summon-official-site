# SkatingPhilosophy Specification
- Target: `src/components/our-way/SkatingPhilosophy.tsx`
- Interaction: desktop 300vh sticky narrative; mobile normal alternating line/image flow.
- Heading: fixed lines “How we think” / “about skating”.
- Six independent Chinese statements and small English supports from the supplied execution plan.
- Desktop: copy 58–65%, visual 35–42%. Each progress segment activates one line and one real image.
- Images: `/images/our-way/*.jpg`, opacity/scale swap only.
- Current line black/700; past 62% black; future 22% black. Last state must retain a single clear focus.
- GSAP context cleanup mandatory; reduced motion shows all lines and first/representative image.
