import { communityItems } from "../../data/community";
import { Reveal } from "../ui/Reveal";

export function CommunityMasonry() {
  return (
    <section id="community" className="section community-section" data-section>
      <Reveal>
        <div className="community-intro">
          <figure><img src="/photos/community-01.jpg" alt="SUMMON community" /></figure>
          <article>
            <p className="eyebrow">Community</p>
            <h2>这里不是单向消费的地方。</h2>
            <p>这里需要人回来，需要人停留，需要人参与。SUMMON 的社区由课程、活动、自由滑行、品牌合作和日常社交组成。</p>
          </article>
        </div>
      </Reveal>
      <div className="masonry-grid">
        {communityItems.map((item) => (
          <article className={`masonry-card masonry-card--${item.color}`} id={item.id} key={item.id}>
            <figure><img src={item.image} alt={item.title} /></figure>
            <div>
              <span>{item.title}</span>
              <h3>{item.subtitle}</h3>
              <p>{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
