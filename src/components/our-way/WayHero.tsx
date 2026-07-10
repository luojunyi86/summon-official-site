/// <reference types="vite/client" />
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WayHero.module.css";

gsap.registerPlugin(ScrollTrigger);

export function WayHero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(`.${styles.titleLine}`);
      const trail = root.querySelector<HTMLElement>(`.${styles.pixelTrail}`);
      const track = root.querySelector<HTMLElement>(`.${styles.track}`);
      const board = root.querySelector<HTMLElement>(`.${styles.board}`);
      const pixels = gsap.utils.toArray<HTMLElement>(`.${styles.pixel}`);
      const wheels = gsap.utils.toArray<HTMLElement>(`.${styles.board} i`);

      if (reducedMotion) {
        gsap.set([...lines, trail, track, board, ...pixels, ...wheels], { clearProps: "all" });
        return;
      }

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .fromTo(root, { scale: 0.94, clipPath: "inset(4% 4% 4% 4% round 38px)" }, {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0% round 26px)",
          duration: 1.15,
        })
        .fromTo(lines, { yPercent: 126, skewY: 7, clipPath: "inset(0 0 100% 0)", opacity: 0 }, {
          yPercent: 0,
          skewY: 0,
          clipPath: "inset(0 0 0% 0)",
          opacity: 1,
          duration: 1.05,
          stagger: 0.13,
        }, 0.08)
        .fromTo(trail, { x: 140, y: -46, rotate: 12, scale: 0.72, opacity: 0 }, {
          x: 0,
          y: 0,
          rotate: 0,
          scale: 1,
          opacity: 1,
          duration: 1.15,
        }, 0.24)
        .fromTo(track, { scale: 0.35, rotate: -36, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, duration: 1.05 }, 0.32)
        .fromTo(board, { xPercent: 60, rotate: 32, scale: 0.45 }, { xPercent: 0, rotate: 0, scale: 1, duration: 1.05 }, 0.42)
        .fromTo(pixels, { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.55, stagger: 0.09, ease: "back.out(1.8)" }, 0.52)
        .fromTo(wheels, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.5, stagger: 0.08, ease: "back.out(2)" }, 0.72);

      gsap.timeline({
        scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.45 },
      })
        .to(root, { backgroundPosition: "84px 56px", ease: "none" }, 0)
        .to(lines[0], { xPercent: -12, y: "-11vh", rotate: -1.5, scale: 1.04, ease: "none" }, 0)
        .to(lines[1], { xPercent: 10, y: "-5vh", rotate: 1.5, scale: 1.08, ease: "none" }, 0)
        .to(trail, { x: -150, y: 96, rotate: -17, scale: 1.25, ease: "none" }, 0)
        .to(board, { xPercent: -45, rotate: -22, ease: "none" }, 0)
        .to(wheels, { rotate: 540, ease: "none" }, 0)
        .to(pixels, { y: (index) => (index - 1) * 74, x: (index) => (1 - index) * 58, rotate: 180, ease: "none" }, 0);
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.hero} aria-labelledby="way-hero-title" data-heavy-motion="hero">
      <div className={styles.meta} aria-label="SUMMON — Answer the call">
        <strong>SUMMON</strong>
        <span>ANSWER THE CALL</span>
      </div>

      <div className={styles.pixelTrail} aria-hidden="true">
        <span className={styles.track} />
        <span className={`${styles.pixel} ${styles.pixelOne}`} />
        <span className={`${styles.pixel} ${styles.pixelTwo}`} />
        <span className={`${styles.pixel} ${styles.pixelThree}`} />
        <span className={styles.board}><i /><i /></span>
      </div>

      <h1 id="way-hero-title" className={styles.title}>
        <span className={styles.titleLine}>Our way</span>
        <span className={styles.titleLine}>
          <span className={styles.desktopLine}>of skating</span>
          <span className={styles.mobileLine}>of<br />skating</span>
        </span>
      </h1>

      <p className={styles.scrollCue}>SCROLL TO ENTER <span aria-hidden="true">↓</span></p>
    </section>
  );
}
