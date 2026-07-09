import { useEffect, useRef, useState } from "react";

export function useInView<T extends HTMLElement>(options: IntersectionObserverInit = {}, once = true) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.unobserve(node);
        } else if (!once) {
          setInView(false);
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -12% 0px", ...options }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, options.rootMargin, options.threshold]);

  return { ref, inView };
}
