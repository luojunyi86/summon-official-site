import { useLayoutEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./CommunityCTA.module.css";

gsap.registerPlugin(ScrollTrigger);

export function CommunityCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const title = section.querySelector("h2");
      const intro = section.querySelector(`.${styles.intro}`);
      const actions = section.querySelector(`.${styles.actions}`);
      const orbit = section.querySelector(`.${styles.orbit}`);
      const orbitPixels = gsap.utils.toArray<HTMLElement>(`.${styles.orbit} i`);
      gsap.timeline({ scrollTrigger: { trigger: section, start: "top 92%", end: "bottom 28%", scrub: 0.42 } })
        .fromTo(section, { scale: 0.9, rotate: -1.5, clipPath: "inset(8% 4% 8% 4% round 44px)" }, { scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none" }, 0)
        .fromTo(title, { xPercent: -22, y: 110, skewY: 8, opacity: 0 }, { xPercent: 0, y: 0, skewY: 0, opacity: 1, ease: "power3.out" }, 0.12)
        .fromTo(intro, { x: 140, opacity: 0 }, { x: 0, opacity: 1, ease: "power3.out" }, 0.38)
        .fromTo(actions, { y: 80, scale: 0.8, opacity: 0 }, { y: 0, scale: 1, opacity: 1, ease: "back.out(1.6)" }, 0.5)
        .fromTo(orbit, { scale: 0.25, rotate: -160, opacity: 0 }, { scale: 1.25, rotate: 22, opacity: .2, ease: "none" }, 0.16)
        .fromTo(orbitPixels, { scale: 0, rotate: -180 }, { scale: 1, rotate: 0, stagger: 0.09, ease: "back.out(2)" }, 0.44);
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="community-cta-title">
      <div className={styles.content}>
        <p className={styles.eyebrow}>KEEP SHOWING UP / 继续相见</p>
        <h2 id="community-cta-title">Join the<br />SUMMON community</h2>
        <p className={styles.intro}>来滑、来看、来认识新的人。这里的故事，从每一次出现开始。</p>
        <div className={styles.actions}>
          <Link className={styles.primary} to="/community">
            <span>Join the community</span>
            <ArrowRight aria-hidden="true" size={24} strokeWidth={2.5} />
          </Link>
          <Link className={styles.secondary} to="/contact">Book your session <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <div className={styles.orbit} aria-hidden="true"><span>S</span><i /><i /><i /></div>
    </section>
  );
}
