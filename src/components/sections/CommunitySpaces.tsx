import { communitySpaceSlides } from "../../data/community";
import { ImageCarousel } from "../interactive/ImageCarousel";
import { ButtonLink } from "../ui/ButtonLink";
import { Reveal } from "../ui/Reveal";

export function CommunitySpaces() {
  return (
    <Reveal>
      <section className="section community-spaces">
        <div>
          <p className="eyebrow">Community Living Spaces</p>
          <h2>SUMMON Community Spaces</h2>
          <p>这里不只是滑板场，也是滑手、家长、朋友和品牌发生连接的地方。你可以在这里休息、等课、看别人滑、认识新的滑手，也可以参与我们的活动、派对和品牌共创。</p>
          <ButtonLink to="/community" variant="light">View the space</ButtonLink>
        </div>
        <ImageCarousel slides={communitySpaceSlides.map((slide) => ({ image: slide.image, label: slide.label }))} />
      </section>
    </Reveal>
  );
}
