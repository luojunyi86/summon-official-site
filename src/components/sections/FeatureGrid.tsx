import { CircleDot, Sparkles } from "lucide-react";
import { featureGrid } from "../../data/features";
import { Reveal } from "../ui/Reveal";

export function FeatureGrid() {
  return (
    <Reveal>
      <section className="section feature-grid">
        <div>
          <p className="eyebrow">SUMMON</p>
          <h2>一种新的滑板空间体验</h2>
          <p>这里有课程、自由滑行、活动、社群、影像内容和品牌合作。你可以把它理解成一个可以持续出现的滑板现场。</p>
        </div>
        <div className="feature-icons">
          {featureGrid.map((item, index) => (
            <article key={item}>
              {index % 2 ? <Sparkles size={22} /> : <CircleDot size={22} />}
              <span>{item}</span>
            </article>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
