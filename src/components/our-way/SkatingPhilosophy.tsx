/// <reference types="vite/client" />
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./SkatingPhilosophy.module.css";

gsap.registerPlugin(ScrollTrigger);

const statements = [
  { zh: "我们相信，滑板应该是自然的，不该带着压力。", en: "We believe skateboarding should feel natural, not pressured.", image: "/images/our-way/community-cheer.jpg" },
  { zh: "可以认真练习，也可以只是来滑。", en: "Focused, but still personal.", image: "/images/our-way/night-trick.jpg" },
  { zh: "可以独自进入状态，也可以和一群人一起。", en: "Social, never forced.", image: "/images/our-way/people-gathering.jpg" },
  { zh: "不需要先证明自己，才有资格进入。", en: "You should not have to prove yourself before you can enter.", image: "/images/our-way/daily-support.jpg" },
  { zh: "因为滑板不该像一场考试。", en: "Because skating should not feel like a test.", image: "/images/our-way/event-crowd.jpg" },
  { zh: "它应该让你想再来一趟。", en: "It should make you want another run.", image: "/images/our-way/night-crew.jpg" },
];

function setActiveState(lines: HTMLElement[], images: HTMLElement[], activeIndex: number) {
  lines.forEach((line, index) => { line.dataset.state = index === activeIndex ? "active" : index < activeIndex ? "past" : "future"; });
  images.forEach((image, index) => { image.dataset.active = String(index === activeIndex); });
}

export function SkatingPhilosophy() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const lines = Array.from(root.querySelectorAll<HTMLElement>(`[data-philosophy-line]`));
    const images = Array.from(root.querySelectorAll<HTMLElement>(`[data-philosophy-image]`));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActiveState(lines, images, 0);

    const context = gsap.context(() => {
      if (reducedMotion || window.innerWidth <= 720) return;
      let current = 0;
      gsap.set(images[0], { autoAlpha: 1, scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 22px)" });
      gsap.set(images.slice(1), { autoAlpha: 0, scale: 1.16, rotate: 3, clipPath: "inset(18% 12% 18% 12% round 32px)" });
      ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        onUpdate: ({ progress }) => {
          const next = Math.min(statements.length - 1, Math.floor(progress * statements.length));
          if (next === current) return;
          const previous = current;
          current = next;
          setActiveState(lines, images, current);
          gsap.killTweensOf([lines[previous], lines[current], images[previous], images[current]]);
          gsap.to(lines[previous], { x: 0, scale: 0.97, opacity: 0.58, duration: 0.42, ease: "power2.out" });
          gsap.fromTo(lines[current], { x: 52, scale: 1.08, opacity: 0 }, { x: 7, scale: 1, opacity: 1, duration: 0.62, ease: "power3.out" });
          gsap.to(images[previous], {
            autoAlpha: 0,
            scale: 1.2,
            rotate: previous < current ? -4 : 4,
            clipPath: "inset(12% 8% 12% 8% round 34px)",
            duration: 0.52,
            ease: "power2.inOut",
          });
          gsap.fromTo(images[current], {
            autoAlpha: 0,
            scale: 1.24,
            rotate: previous < current ? 5 : -5,
            clipPath: "inset(28% 18% 28% 18% round 46px)",
          }, {
            autoAlpha: 1,
            scale: 1,
            rotate: 0,
            clipPath: "inset(0% 0% 0% 0% round 22px)",
            duration: 0.76,
            ease: "power3.out",
          });
        },
      });
      gsap.fromTo(root.querySelector(`.${styles.heading}`), { y: 80, opacity: 0 }, {
        y: 0,
        opacity: 1,
        scrollTrigger: { trigger: root, start: "top 75%", end: "top 20%", scrub: 0.6 },
      });
      gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.55 } })
        .to(root.querySelector(`.${styles.heading}`), { xPercent: -8, y: -32, scale: 1.045, ease: "none" }, 0)
        .to(root.querySelector(`.${styles.visual}`), { y: -34, rotate: 1.8, scale: 1.055, ease: "none" }, 0)
        .to(root.querySelector(`.${styles.statements}`), { y: 28, ease: "none" }, 0);
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.section} aria-labelledby="philosophy-title" data-heavy-motion="philosophy">
      <div className={styles.sticky}>
        <h2 id="philosophy-title" className={styles.heading}>How we think<br />about skating</h2>
        <div className={styles.layout}>
          <div className={styles.statements}>
            {statements.map((statement, index) => (
              <article key={statement.zh} className={styles.statement} data-philosophy-line data-state={index === 0 ? "active" : "future"}>
                <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <p className={styles.zh}>{statement.zh}</p>
                <p className={styles.en} lang="en">{statement.en}</p>
                <img className={styles.mobileImage} src={statement.image} alt="SUMMON 滑板现场" />
              </article>
            ))}
          </div>
          <figure className={styles.visual} aria-label="SUMMON 滑板现场">
            {statements.map((statement, index) => (
              <img key={statement.image} src={statement.image} alt="" data-philosophy-image data-active={String(index === 0)} />
            ))}
          </figure>
        </div>
      </div>
    </section>
  );
}
