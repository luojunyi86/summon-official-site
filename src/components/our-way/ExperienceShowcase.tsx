import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./ExperienceShowcase.module.css";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    title: "Your Session",
    titleZh: "你的滑行",
    zh: "从你现在会的开始。目标清楚，节奏不过度，也留下足够时间真正上板。",
    en: "Start from where you are. Clear goals, a manageable pace, and enough time to actually skate.",
    image: "/images/our-way/night-trick.jpg",
    alt: "SUMMON 夜间场地中的滑板练习",
    color: "yellow",
  },
  {
    title: "Skate Community",
    titleZh: "滑板社群",
    zh: "你可以一个人来，也可以在这里认识一起滑的人。社交会自然发生，但不会被强迫。",
    en: "Come alone or meet people to skate with. Connection happens naturally, never by force.",
    image: "/images/our-way/night-crew.jpg",
    alt: "SUMMON 夜间滑板社群成员在场边相聚",
    color: "green",
  },
  {
    title: "Daily Support",
    titleZh: "日常支持",
    zh: "器材、场地、练习和现场问题，都有人可以直接说明。少一点障碍，多一点真正的滑行时间。",
    en: "Equipment, space, practice and everyday questions are easy to sort out. Less friction. More time on the board.",
    image: "/images/our-way/daily-support.jpg",
    alt: "SUMMON 场地中的日常滑板支持",
    color: "cream",
  },
  {
    title: "Safety & Progress",
    titleZh: "安全与进步",
    zh: "先建立控制，再增加难度。你知道自己正在练什么，也知道下一步在哪里。",
    en: "Build control before adding difficulty. Know what you are working on, and what comes next.",
    image: "/images/our-way/city-session.jpg",
    alt: "SUMMON 城市滑板现场的进阶练习",
    color: "blue",
  },
  {
    title: "Events & Culture",
    titleZh: "活动与文化",
    zh: "比赛、活动、影像、展览和品牌合作持续发生。滑板不会在课程结束后停止。",
    en: "Events, sessions, films, exhibitions and collaborations keep happening. Skateboarding does not stop when the lesson ends.",
    image: "/images/our-way/event-crowd.jpg",
    alt: "SUMMON 滑板日活动现场人群",
    color: "red",
  },
  {
    title: "Digital Experience",
    titleZh: "数字体验",
    zh: "预约、咨询、活动信息和社群入口集中在一个位置。找到你需要的内容，然后直接进入现场。",
    en: "Bookings, information, events and community access live in one place. Find what you need, then step into the real space.",
    image: "/images/our-way/summon-interview.jpg",
    alt: "SUMMON 活动影像与现场信息记录",
    color: "yellow",
  },
] as const;

export function ExperienceShowcase() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const ctx = gsap.context(() => {
      const panels = panelRefs.current.filter(Boolean) as HTMLElement[];
      const panelImages = panels.map((panel) => panel.querySelector("img"));
      gsap.set(panels, { autoAlpha: 0, y: 80, scale: 0.9, rotate: 2.2, clipPath: "inset(32% 10% 32% 10% round 38px)" });
      gsap.set(panels[0], { autoAlpha: 1, y: 0, scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 22px)" });
      gsap.set(panelImages, { scale: 1.08 });
      gsap.set(panelImages[0], { scale: 1 });

      let previous = 0;
      ScrollTrigger.matchMedia({
        "(min-width: 769px) and (prefers-reduced-motion: no-preference)": () => {
          const trigger = ScrollTrigger.create({
            trigger: root,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.35,
            onUpdate: ({ progress }) => {
              stage.style.setProperty("--chapter-progress", String(Math.max(0.02, progress)));
              const next = Math.min(experiences.length - 1, Math.floor(progress * experiences.length));
              if (next === previous) return;
              gsap.killTweensOf([panels[previous], panels[next]]);
              gsap.to(panels[previous], {
                autoAlpha: 0,
                y: -90,
                scale: 1.08,
                rotate: -2.4,
                clipPath: "inset(34% 12% 34% 12% round 42px)",
                duration: 0.48,
                ease: "power2.inOut",
              });
              gsap.fromTo(
                panels[next],
                { autoAlpha: 0, y: 100, scale: 0.88, rotate: 3.2, clipPath: "inset(38% 16% 38% 16% round 54px)" },
                { autoAlpha: 1, y: 0, scale: 1, rotate: 0, clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 0.72, ease: "power3.out" }
              );
              gsap.fromTo(panelImages[next], { scale: 1.22, rotate: 1.2 }, { scale: 1, rotate: 0, duration: 0.92, ease: "power3.out" });
              stage.dataset.color = experiences[next].color;
              previous = next;
              setActiveIndex(next);
            },
          });
          gsap.timeline({ scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: 0.5 } })
            .to(stage, { backgroundPosition: "112px 84px", ease: "none" }, 0)
            .to(stage.querySelector(`.${styles.intro} h2`), { y: -42, x: 22, scale: 1.035, ease: "none" }, 0);
          return () => trigger.kill();
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const goTo = (index: number) => {
    if (!rootRef.current) return;
    const travel = rootRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: rootRef.current.offsetTop + travel * ((index + 0.5) / experiences.length),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  return (
    <section ref={rootRef} className={styles.root} aria-labelledby="experience-title" data-heavy-motion="experience">
      <div ref={stageRef} className={styles.stage} data-color="yellow">
        <div className={styles.progressRail} aria-hidden="true"><i /></div>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>THE SUMMON EXPERIENCE</p>
          <h2 id="experience-title">What this means<br />for you</h2>
          <nav className={styles.index} aria-label="Experience chapters">
            {experiences.map((item, index) => (
              <button
                key={item.title}
                type="button"
                className={index === activeIndex ? styles.active : undefined}
                aria-current={index === activeIndex ? "step" : undefined}
                onClick={() => goTo(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{item.title}</span>
              </button>
            ))}
          </nav>
        </header>

        <div className={styles.viewport}>
          {experiences.map((item, index) => (
            <article
              key={item.title}
              ref={(node) => { panelRefs.current[index] = node; }}
              className={styles.panel}
              data-mobile-color={item.color}
            >
              <figure><img src={item.image} alt={item.alt} /></figure>
              <div className={styles.copy}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}<small>{item.titleZh}</small></h3>
                  <p>{item.zh}</p>
                  <p lang="en">{item.en}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
