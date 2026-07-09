import { experienceCards } from "../../data/features";
import { Reveal } from "../ui/Reveal";

export function ExperienceGrid() {
  return (
    <Reveal>
      <section className="section experience-grid">
        <article className="experience-card experience-card--main">
          <p>{experienceCards[0].label}</p>
          <h2>{experienceCards[0].title}</h2>
          <span>{experienceCards[0].text}</span>
        </article>
        <figure>
          <img src="/photos/space-01.jpg" alt="SUMMON 场地实景" />
        </figure>
        <article className="experience-card experience-card--yellow">
          <p>{experienceCards[1].label}</p>
          <h3>{experienceCards[1].title}</h3>
          <ul>{experienceCards[1].items?.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <article className="experience-card experience-card--purple">
          <p>{experienceCards[2].label}</p>
          <h3>{experienceCards[2].title}</h3>
          <ul>{experienceCards[2].items?.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <figure>
          <img src="/photos/event-01.jpg" alt="SUMMON 活动现场" />
        </figure>
      </section>
    </Reveal>
  );
}
