import { useEffect, useRef, useState } from "react";
import { practiceItems } from "../../data/features";

export function PracticeScrollSection() {
  const [activeId, setActiveId] = useState(practiceItems[0].id);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const active = practiceItems.find((item) => item.id === activeId) ?? practiceItems[0];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const nextId = visible?.target.getAttribute("data-practice-id");
        if (nextId) setActiveId(nextId);
      },
      { threshold: [0.28, 0.44, 0.62], rootMargin: "-22% 0px -30% 0px" }
    );

    stepRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section practice-section">
      <div className="practice-sticky">
        <figure>
          <img key={active.image} src={active.image} alt={active.title} />
        </figure>
        <article>
          <p className="eyebrow">What this means in practice</p>
          <h2>{active.title}</h2>
          <p>{active.text}</p>
        </article>
      </div>
      <div className="practice-steps" aria-label="Practice scroll steps">
        {practiceItems.map((item, index) => (
          <article
            key={item.id}
            ref={(node) => {
              stepRefs.current[index] = node;
            }}
            data-practice-id={item.id}
            className={activeId === item.id ? "is-active" : ""}
          >
            <button
              type="button"
              onMouseEnter={() => setActiveId(item.id)}
              onFocus={() => setActiveId(item.id)}
              onClick={() => {
                setActiveId(item.id);
                stepRefs.current[index]?.scrollIntoView({ block: "center", behavior: "smooth" });
              }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <small>{item.text}</small>
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
