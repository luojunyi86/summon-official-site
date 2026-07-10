import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./DefinesSummon.module.css";

gsap.registerPlugin(ScrollTrigger);

const pillars = [
  {
    number: "01",
    title: "People",
    titleZh: "人",
    zh: "从第一次上板的人，到持续创造现场的人。滑手、教练、朋友、家人和合作伙伴共同形成 SUMMON。",
    en: "From first-time skaters to the people who keep the scene moving.",
    image: "/images/our-way/people-gathering.jpg",
    alt: "SUMMON 活动中在场边交流的人们",
    tone: "people",
    pixel: "faces",
  },
  {
    number: "02",
    title: "Space",
    titleZh: "空间",
    zh: "一个真实可滑、可停留、可交流的城市空间。它不是背景，也不是临时搭建的场景。",
    en: "A real urban space to skate, stay and connect. Not a backdrop. Not a temporary setup.",
    image: "/images/our-way/city-session.jpg",
    alt: "SUMMON 城市滑板场的真实空间与人群",
    tone: "space",
    pixel: "ramp",
  },
  {
    number: "03",
    title: "Culture",
    titleZh: "文化",
    zh: "课程帮助人开始，社群让人留下。活动、影像和合作让文化继续向前。",
    en: "Lessons help people begin. Community, events, content and collaboration keep the culture moving.",
    image: "/images/our-way/community-cheer.jpg",
    alt: "SUMMON 滑板文化活动中的观众与滑手",
    tone: "culture",
    pixel: "signal",
  },
] as const;

export function DefinesSummon() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const heading = root.querySelector<HTMLElement>(`.${styles.heading}`);
      const title = root.querySelector<HTMLElement>(`.${styles.heading} h2`);
      const bigPixels = gsap.utils.toArray<HTMLElement>(`.${styles.bigPixel} i`);
      const posters = gsap.utils.toArray<HTMLElement>(`.${styles.poster}`);

      gsap.timeline({ scrollTrigger: { trigger: heading, start: "top 82%", end: "bottom 22%", scrub: 0.48 } })
        .fromTo(heading, { scale: 0.88, rotate: -1.6, clipPath: "inset(8% 5% 8% 5% round 44px)" }, { scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 26px)", ease: "none" }, 0)
        .fromTo(title, { xPercent: -14, y: 90, skewY: 6, opacity: 0 }, { xPercent: 0, y: 0, skewY: 0, opacity: 1, ease: "none" }, 0.08)
        .fromTo(bigPixels, { scale: 0, rotate: -120, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, stagger: 0.045, ease: "back.out(1.7)" }, 0.18)
        .to(bigPixels, { x: (index) => (index % 3 - 1) * 32, y: (index) => (Math.floor(index / 3) - 1) * 28, rotate: (index) => (index - 4) * 7, ease: "none" }, 0.62);

      posters.forEach((poster, index) => {
        const image = poster.querySelector("img");
        const mark = poster.querySelector(`.${styles.pixelMark}`);
        gsap.timeline({ scrollTrigger: { trigger: poster, start: "top 92%", end: "top 24%", scrub: 0.45 } })
          .fromTo(poster, { y: 150, rotate: index % 2 ? 4 : -4, scale: 0.78, opacity: 0, clipPath: "inset(28% 12% 28% 12% round 44px)" }, { y: 0, rotate: 0, scale: 1, opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)", ease: "none" }, 0)
          .fromTo(image, { scale: 1.28, rotate: index % 2 ? -3 : 3 }, { scale: 1, rotate: 0, ease: "none" }, 0)
          .fromTo(mark, { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, ease: "back.out(1.8)" }, 0.52);
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={rootRef} className={styles.root} aria-labelledby="defines-title">
      <header className={styles.heading}>
        <p>THREE THINGS. ONE LIVING SCENE.</p>
        <h2 id="defines-title">What defines<br />SUMMON</h2>
        <div className={styles.bigPixel} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      </header>
      <div className={styles.posters}>
        {pillars.map((pillar, index) => (
          <article key={pillar.title} className={`${styles.poster} ${styles[pillar.tone]}`} style={{ "--delay": `${index * 110}ms` } as React.CSSProperties}>
            <header><span>{pillar.number}</span><h3>{pillar.title}<small>{pillar.titleZh}</small></h3></header>
            <figure>
              <img src={pillar.image} alt={pillar.alt} />
              <div className={`${styles.pixelMark} ${styles[pillar.pixel]}`} aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
            </figure>
            <div className={styles.copy}><p>{pillar.zh}</p><p lang="en">{pillar.en}</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}
