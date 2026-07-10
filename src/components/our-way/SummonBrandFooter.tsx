import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";
import { contact } from "../../data/contact";
import styles from "./SummonBrandFooter.module.css";

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  { label: "SUMMON Space", to: "/summon-space" },
  { label: "Our way of skating", to: "/our-way-of-skating" },
  { label: "Community", to: "/community" },
  { label: "Contact", to: "/contact" },
];

const boardPixels = Array.from({ length: 24 }, (_, index) => index);

export function SummonBrandFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const context = gsap.context(() => {
      const board = footer.querySelector("[data-pixel-board]");
      const boardPixels = gsap.utils.toArray<HTMLElement>(`.${styles.board} i`);
      const wheels = gsap.utils.toArray<HTMLElement>(`.${styles.board} span`);
      const trailPixels = gsap.utils.toArray<HTMLElement>(`.${styles.trail} i`);
      const wordmark = footer.querySelector("[data-footer-wordmark]");

      gsap.timeline({ scrollTrigger: { trigger: footer, start: "top 92%", end: "top 18%", scrub: 0.42 } })
        .fromTo(footer, { backgroundPosition: "0px 0px" }, { backgroundPosition: "140px 96px", ease: "none" }, 0)
        .fromTo(board, { xPercent: -180, y: 120, rotate: -24, scale: 0.45, opacity: 0 }, { xPercent: 18, y: 0, rotate: 8, scale: 1.08, opacity: 1, ease: "power2.out" }, 0)
        .fromTo(boardPixels, { scale: 0, rotate: -180, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, stagger: 0.018, ease: "back.out(1.7)" }, 0.18)
        .fromTo(wheels, { scale: 0, rotate: -540 }, { scale: 1, rotate: 720, stagger: 0.08, ease: "none" }, 0.24)
        .fromTo(trailPixels, { x: -260, y: (index) => (index - 2) * 90, rotate: -180, scale: 0, opacity: 0 }, { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1, stagger: 0.07, ease: "back.out(2)" }, 0.12)
        .to(board, { xPercent: 64, y: -32, rotate: -6, scale: 1, ease: "none" }, 0.72)
        .to(trailPixels, { x: (index) => -index * 34, y: (index) => (index % 2 ? 28 : -22), rotate: 120, ease: "none" }, 0.7)
        .fromTo(wordmark, { yPercent: 70, scale: 0.82, skewY: 6, opacity: 0, clipPath: "inset(100% 0 0 0)" }, { yPercent: 0, scale: 1, skewY: 0, opacity: 1, clipPath: "inset(0% 0 0 0)", ease: "power3.out" }, 0.66);
    }, footer);

    return () => context.revert();
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer} data-heavy-motion="footer">
      <div className={styles.motion} aria-hidden="true">
        <div className={styles.trail}><i /><i /><i /><i /><i /></div>
        <div className={styles.board} data-pixel-board>
          {boardPixels.map((pixel) => <i key={pixel} />)}
          <span className={styles.wheelOne} />
          <span className={styles.wheelTwo} />
        </div>
      </div>

      <div className={styles.top}>
        <p className={styles.call}>ANSWER THE CALL<br />SKATE WITH SUMMON.</p>
        <nav className={styles.links} aria-label="Footer">
          {footerLinks.map((item) => <Link key={item.label} to={item.to}>{item.label}</Link>)}
        </nav>
        <address className={styles.contact}>
          <p>微信 / WeChat: {contact.wechat}</p>
          <p>{contact.address}</p>
          <p>{contact.venue} / {contact.metro}</p>
          <p>{contact.socials.join(" / ")}</p>
        </address>
      </div>

      <div className={styles.wordmark} data-footer-wordmark>
        <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
      </div>
      <div className={styles.bottom}>
        <span>© 2026 SUMMON</span>
        <span>GUANGZHOU / CHINA</span>
      </div>
    </footer>
  );
}
