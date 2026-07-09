import { ButtonLink } from "../ui/ButtonLink";

export function HeroSection({ onBook }: { onBook: () => void }) {
  return (
    <section id="space" className="section hero-section" data-section>
      <figure className="hero-media">
        <img src="/photos/hero-session.jpg" alt="SUMMON 滑板空间现场" />
      </figure>
      <div className="hero-copy">
        <p>SUMMON Space</p>
        <h1>Home of the skate community.</h1>
        <span>一个以滑板为核心的城市文化空间。在这里滑行、学习、休息、聚集，也和新的朋友发生连接。</span>
        <ButtonLink variant="light" onClick={onBook}>Book your Session</ButtonLink>
      </div>
    </section>
  );
}
