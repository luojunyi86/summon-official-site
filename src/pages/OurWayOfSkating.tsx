import { useEffect, useLayoutEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CommunityCTA } from "../components/our-way/CommunityCTA";
import { DefinesSummon } from "../components/our-way/DefinesSummon";
import { DifferenceStack } from "../components/our-way/DifferenceStack";
import { ExperienceShowcase } from "../components/our-way/ExperienceShowcase";
import { SkatingPhilosophy } from "../components/our-way/SkatingPhilosophy";
import { SummonBrandFooter } from "../components/our-way/SummonBrandFooter";
import { WayHero } from "../components/our-way/WayHero";
import { WayOpeningStatement } from "../components/our-way/WayOpeningStatement";
import styles from "./OurWayOfSkating.module.css";

export function OurWayOfSkating() {
  useEffect(() => {
    document.body.classList.add("our-way-page-active");
    return () => document.body.classList.remove("our-way-page-active");
  }, []);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div className={styles.page}>
      <WayHero />
      <WayOpeningStatement />
      <SkatingPhilosophy />

      <figure className={styles.realityBreak}>
        <img src="/images/our-way/city-session.jpg" alt="SUMMON 世界滑板日城市滑行现场" />
        <figcaption>
          <span>REAL SPACE</span><span>REAL PEOPLE</span><span>REAL SKATING</span>
        </figcaption>
      </figure>

      <ExperienceShowcase />
      <DefinesSummon />
      <DifferenceStack />
      <CommunityCTA />
      <SummonBrandFooter />
    </div>
  );
}
