/// <reference types="vite/client" />
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./WayOpeningStatement.module.css";

gsap.registerPlugin(ScrollTrigger);

export function WayOpeningStatement() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const revealItems = gsap.utils.toArray<HTMLElement>(`[data-opening-reveal]`);
      const pixels = root.querySelector<HTMLElement>(`.${styles.pixelRoute}`);
      const pixelBlocks = gsap.utils.toArray<HTMLElement>(`.${styles.pixelRoute} i`);
      if (reducedMotion) {
        gsap.set([...revealItems, pixels, ...pixelBlocks], { clearProps: "all" });
        return;
      }

      gsap.timeline({
        scrollTrigger: { trigger: root, start: "top 88%", end: "bottom 22%", scrub: 0.42 },
      })
        .fromTo(root, { scale: 0.88, rotate: 1.5, clipPath: "inset(8% 4% 8% 4% round 42px)" }, { scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.15 })
        .fromTo(revealItems[0], { yPercent: 85, skewY: 8, opacity: 0, clipPath: "inset(0 0 100% 0)" }, { yPercent: 0, skewY: 0, opacity: 1, clipPath: "inset(0 0 0% 0)", duration: 1.1 }, 0.18)
        .fromTo(revealItems[1], { x: -90, y: 38, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1 }, 0.9)
        .fromTo(revealItems[2], { x: 70, y: 28, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 1 }, 1.62)
        .fromTo(pixels, { opacity: 0, x: 180, y: -70, rotate: -28, scale: 0.5 }, { opacity: 1, x: 0, y: 0, rotate: -5, scale: 1, duration: 1.2 }, 0.38)
        .fromTo(pixelBlocks, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, duration: 0.5, stagger: 0.1, ease: "back.out(2)" }, 0.82)
        .to(pixels, { rotate: 9, x: -48, y: 26, scale: 1.12, duration: 1 }, 1.55)
        .to(revealItems[0], { xPercent: 4, scale: 1.035, duration: 1 }, 1.75);
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section} aria-labelledby="opening-title" data-heavy-motion="opening">
      <div className={styles.content}>
        <h2 id="opening-title" data-opening-reveal>A more natural way to skate.</h2>
        <p className={styles.chinese} data-opening-reveal>
          从第一次蹬地，到找到自己的节奏。<br />
          SUMMON 把空间、学习、社群与文化放在同一个真实现场里。<br />
          更容易开始，也更值得回来。
        </p>
        <p className={styles.english} data-opening-reveal>
          From the first push to finding your own rhythm.<br />
          SUMMON brings space, learning, community and culture into one real place.<br />
          Easy to enter. Worth coming back to.
        </p>
      </div>
      <div className={styles.pixelRoute} aria-hidden="true"><i /><i /><i /><i /><span /></div>
    </section>
  );
}
