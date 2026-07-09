import { definesUs } from "../../data/features";
import { Reveal } from "../ui/Reveal";

export function DefinesUs() {
  return (
    <Reveal>
      <section className="section defines-us">
        <h2>What defines SUMMON</h2>
        <div>
          {definesUs.map((item) => (
            <article key={item.title}>
              <div className={`pixel-icon pixel-icon--${item.pixel}`} aria-hidden="true" />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
