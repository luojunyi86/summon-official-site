import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./DifferenceStack.module.css";

gsap.registerPlugin(ScrollTrigger);

const differences = [
  {
    number: "01",
    title: "Start where you are",
    text: "无论是第一次上板，还是想找回更稳定的节奏，都可以从当下开始。不同阶段，不同速度，但同样认真。",
    tone: "yellow",
  },
  {
    number: "02",
    title: "A real space to return to",
    text: "不只是来一次的场地。这里有熟悉的地形、面孔和日常，让滑板成为你愿意反复回来的一部分。",
    tone: "blue",
  },
  {
    number: "03",
    title: "Learning and community together",
    text: "学习不发生在孤立的课程里。观察、交流、一起练习，让技术进步和人与人的连接同时发生。",
    tone: "green",
  },
  {
    number: "04",
    title: "Culture that keeps moving",
    text: "活动、内容、合作与真实现场持续流动。SUMMON 不把滑板停在课堂，而是让它继续进入城市生活。",
    tone: "purple",
  },
] as const;

export function DifferenceStack() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-difference-card]");
      const stages = gsap.utils.toArray<HTMLElement>(`.${styles.stage}`);
      const heading = section.querySelector<HTMLElement>(`.${styles.heading}`);
      gsap.fromTo(heading, { xPercent: -12, y: 80, skewY: 7, opacity: 0 }, {
        xPercent: 0,
        y: 0,
        skewY: 0,
        opacity: 1,
        scrollTrigger: { trigger: heading, start: "top 88%", end: "bottom 35%", scrub: 0.45 },
      });
      cards.forEach((card, index) => {
        const mark = card.querySelector(`.${styles.mark}`);
        gsap.fromTo(
          card,
          { yPercent: 34, scale: 0.78, rotate: index % 2 ? 4 : -4, opacity: 0, clipPath: "inset(24% 10% 24% 10% round 46px)" },
          {
            yPercent: 0,
            scale: 1,
            rotate: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 42px)",
            ease: "none",
            scrollTrigger: {
              trigger: stages[index],
              start: "top 92%",
              end: "top 18%",
              scrub: 0.42,
            },
          },
        );
        gsap.fromTo(mark, { xPercent: 70, rotate: -45, opacity: 0 }, {
          xPercent: 0,
          rotate: 0,
          opacity: .95,
          scrollTrigger: { trigger: stages[index], start: "top 80%", end: "top 18%", scrub: 0.5 },
        });

        if (index < cards.length - 1) {
          gsap.timeline({ scrollTrigger: { trigger: stages[index + 1], start: "top 88%", end: "top 16%", scrub: 0.5 } })
            .to(card, { y: -110, scale: 0.86, rotate: index % 2 ? -3.5 : 3.5, opacity: 0.42, ease: "none" }, 0)
            .to(mark, { xPercent: index % 2 ? 45 : -45, rotate: index % 2 ? 70 : -70, opacity: 0.18, ease: "none" }, 0);
        }
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="difference-title" data-heavy-motion="difference">
      <header className={styles.heading}>
        <p>04 / THE DIFFERENCE</p>
        <h2 id="difference-title">
          Why SUMMON
          <span>stands out</span>
        </h2>
      </header>

      <div className={styles.stack}>
        {differences.map((item, index) => (
          <div className={styles.stage} key={item.number}>
            <article
              className={`${styles.card} ${styles[item.tone]}`}
              data-difference-card
              style={{ "--stack-index": index } as React.CSSProperties}
            >
              <span className={styles.number}>{item.number}</span>
              <div className={styles.copy}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
              <span className={styles.mark} aria-hidden="true">S</span>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}
