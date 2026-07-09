import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Slide = {
  image: string;
  label?: string;
  alt?: string;
};

export function ImageCarousel({ slides, className = "" }: { slides: Slide[]; className?: string }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slides.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const active = slides[activeIndex];
  const go = (direction: number) => {
    setActiveIndex((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div className={`image-carousel ${className}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="image-carousel__stage">
        <img key={active.image} src={active.image} alt={active.alt ?? active.label ?? "SUMMON image"} />
        {active.label ? <span>{active.label}</span> : null}
      </div>
      <div className="image-carousel__controls">
        <button type="button" aria-label="Previous image" onClick={() => go(-1)}>
          <ArrowLeft size={18} />
        </button>
        <div>
          {slides.map((slide, index) => (
            <button
              key={`${slide.image}-${index}`}
              type="button"
              aria-label={`Go to image ${index + 1}`}
              className={index === activeIndex ? "is-active" : ""}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <button type="button" aria-label="Next image" onClick={() => go(1)}>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
