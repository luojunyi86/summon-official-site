import { ArrowDown, ArrowUpRight, Heart, ShieldCheck, Sparkles, UsersRound, Wifi, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { tickerWords } from "../../data/features";

const livingCards = [
  {
    title: "课程入口",
    subtitle: "从第一次上板开始",
    items: ["体验课", "团课 / 课包", "1V1 私教", "陆冲基础"],
    tone: "purple"
  },
  {
    title: "安全与进阶",
    subtitle: "稳定练习，现场指导",
    items: ["基础站姿", "刹停与转向", "护具建议", "动作纠正"],
    tone: "orange"
  },
  {
    title: "活动现场",
    subtitle: "让滑板真实发生",
    items: ["世界滑板日", "品牌共创", "夜间聚会", "影像记录"],
    tone: "yellow"
  },
  {
    title: "社群支持",
    subtitle: "来这里，不只是上课",
    items: ["滑手社群", "家长等候", "休息交流", "城市滑行"],
    tone: "green"
  }
];

const unitFeatures = [
  { icon: Sparkles, label: "Indoor skate space" },
  { icon: ShieldCheck, label: "Coach guidance" },
  { icon: UsersRound, label: "Community events" },
  { icon: Zap, label: "Open skate" },
  { icon: Heart, label: "Parent waiting area" },
  { icon: Wifi, label: "WeChat booking" }
];

const defines = [
  {
    title: "For People",
    text: "滑手、学生、家长、教练、朋友和品牌伙伴共同决定 SUMMON 的现场感。这里首先是人的空间。",
    symbol: "S"
  },
  {
    title: "By Session",
    text: "每一次课程、自由滑行和活动都被认真组织。我们关心动作进步，也关心你是否愿意继续回来。",
    symbol: "↗"
  },
  {
    title: "With Culture",
    text: "SUMMON 不只做培训。我们也做活动、影像、品牌合作和社群内容，让滑板在城市里真实发生。",
    symbol: "❤"
  }
];

const gallery = [
  { src: "/photos/summon-events/skate-day-session.jpg", label: "Skate Day" },
  { src: "/photos/event-01.jpg", label: "Events" },
  { src: "/photos/summon-events/new-year-night.jpg", label: "Night" },
  { src: "/photos/summon-events/sticker-pack.png", label: "Brand" }
];

export function UnitsInspiredHome({ onBook }: { onBook: () => void }) {
  return (
    <div className="units-home">
      <section className="units-hero section" id="home">
        <img src="/photos/summon-events/skate-day-hero.jpg" alt="SUMMON 世界滑板日活动现场" />
        <div className="units-hero__shade" />
        <div className="units-hero__copy">
          <h1>Home of the skate community.</h1>
          <p>一个以滑板为核心的城市文化空间。在这里滑行、学习、休息、聚集，也和新的朋友发生连接。</p>
          <button type="button" onClick={onBook}>
            Book your Session <ArrowUpRight size={18} />
          </button>
        </div>
      </section>

      <section className="units-location section">
        <article>
          <span>Location</span>
          <h2>Where your everyday skate rhythm just works</h2>
          <p>
            SUMMON 位于广州芳华里。课程、自由滑行、活动、等候和休息都在同一个现场完成，
            让第一次尝试和长期练习都更容易发生。
          </p>
          <div>
            <em>Open skate</em>
            <strong>Book on WeChat</strong>
          </div>
        </article>
        <figure>
          <img src="/photos/space-01.jpg" alt="SUMMON 滑板场空间" />
        </figure>
      </section>

      <Marquee tone="red" words={tickerWords.slice(0, 6)} />

      <section className="units-living section">
        <article className="units-living__intro">
          <span>All-inclusive Skating</span>
          <img src="/photos/summon-events/lion-eye-sticker.png" alt="SUMMON 醒狮眼 S 标准色贴纸" />
          <div>
            <h2>One space. An entire skate scene.</h2>
            <p>从体验课到自由滑行，从活动现场到品牌合作，SUMMON 把滑板、社群和内容放在同一个真实空间里。</p>
          </div>
        </article>

        <figure className="units-living__photo">
          <img src="/photos/summon-events/skate-day-community.jpg" alt="SUMMON 社区滑板活动" />
        </figure>

        {livingCards.map((card) => (
          <article className={`units-service units-service--${card.tone}`} key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.subtitle}</p>
            <ul>
              {card.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <Marquee tone="blue" words={["Intro Session", "Group Class", "Private Class", "Free Skate", "Brand Pop-up"]} />

      <section className="units-typical section">
        <article>
          <span>Our Space</span>
          <h2>Skate space, redefined.</h2>
          <p>
            一个可学习、可练习、可停留、可发生内容的城市滑板空间。你可以从零基础开始，
            也可以把这里当作长期出现的日常现场。
          </p>
          <div className="units-feature-list">
            {unitFeatures.map(({ icon: Icon, label }) => (
              <span key={label}>
                <Icon size={28} />
                {label}
              </span>
            ))}
          </div>
          <Link to="/summon-space">Check out SUMMON <ArrowUpRight size={18} /></Link>
        </article>
        <figure>
          <img src="/photos/open-skate.jpg" alt="SUMMON 自由滑行现场" />
        </figure>
      </section>

      <section className="units-community section">
        <figure>
          <img src="/photos/storefront-01.jpg" alt="SUMMON 门店入口" />
        </figure>
        <article>
          <span>Community</span>
          <h2>A shared way of skating</h2>
          <p>
            SUMMON 的社群来自共同出现的时刻：课程后的停留、活动当天的协作、夜晚的滑行、
            以及一次次被记录下来的现场。
          </p>
          <Link to="/community">Join our community <ArrowUpRight size={18} /></Link>
        </article>
        <figure>
          <img src="/photos/summon-events/skate-day-session.jpg" alt="SUMMON 世界滑板日现场" />
        </figure>
      </section>

      <section className="units-defines-header section">
        <ArrowDown size={44} />
        <h2>What defines us</h2>
        <ArrowDown size={44} />
      </section>

      <section className="units-defines section">
        {defines.map((item) => (
          <article key={item.title}>
            <div>{item.symbol}</div>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="units-instagram section">
        <article>
          <span>Instagram</span>
          <h2>Staying connected</h2>
        </article>
        <div>
          {gallery.map((item) => (
            <figure key={item.label}>
              <img src={item.src} alt={`SUMMON ${item.label}`} />
              <figcaption>{item.label}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <footer className="units-footer section">
        <div>
          <h2>Join our newsletter</h2>
          <form>
            <input aria-label="Email" placeholder="Your email here" type="email" />
            <button aria-label="Submit" type="submit">
              <ArrowUpRight size={22} />
            </button>
          </form>
        </div>
        <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
        <p>© 2026 SUMMON Skatepark</p>
      </footer>
    </div>
  );
}

function Marquee({ tone, words }: { tone: "red" | "blue"; words: string[] }) {
  const repeated = [...words, ...words];

  return (
    <section className={`units-marquee units-marquee--${tone} section`} aria-label="SUMMON highlights">
      <div>
        {repeated.map((word, index) => (
          <span key={`${word}-${index}`}>{word}</span>
        ))}
      </div>
    </section>
  );
}
