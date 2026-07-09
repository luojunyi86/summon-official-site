import { useEffect, useRef, useState } from "react";
import { whyStandOut } from "../../data/features";

export function WhyStandOut() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const index = Number(visible?.target.getAttribute("data-card-index"));
        if (!Number.isNaN(index)) setActiveIndex(index);
      },
      { threshold: [0.32, 0.5, 0.68], rootMargin: "-18% 0px -32% 0px" }
    );

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section standout-section">
      <h2>Why SUMMON stands out</h2>
      <div className="standout-stack">
        {whyStandOut.map((item, index) => (
          <article
            key={item.number}
            ref={(node) => {
              cardRefs.current[index] = node;
            }}
            data-card-index={index}
            className={index === activeIndex ? "is-active" : index < activeIndex ? "is-past" : "is-next"}
            style={{ ["--index" as string]: index }}
          >
            <span>{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
