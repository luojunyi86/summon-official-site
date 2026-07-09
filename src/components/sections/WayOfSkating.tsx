import { ScrollPixelAnimation } from "../interactive/ScrollPixelAnimation";

export function WayOfSkating() {
  return (
    <section id="way" className="section way-section" data-section>
      <div className="way-hero">
        <ScrollPixelAnimation />
        <h2>Our way<br />of skating</h2>
      </div>
      <article className="way-manifesto">
        <div>
          {[
            "滑板应该是自然的，不应该是有压力的。",
            "它可以是训练，也可以是社交。",
            "可以是小朋友的第一节课，也可以是成年人的一个出口。",
            "可以是活动现场，也可以是你每周固定出现的一小时。",
            "SUMMON 设计空间、课程和活动的方式，核心不是把人快速推向消费，而是让人愿意回来。",
            "一个滑板空间如果能形成社群、内容和真实现场，它才有持续生长的可能。"
          ].map((line, index) => (
            <p key={line} style={{ ["--delay" as string]: `${index * 90}ms` }}>{line}</p>
          ))}
        </div>
        <div className="pixel-symbols" aria-hidden="true">
          <span>▧</span>
          <span>⚡</span>
          <span>●</span>
          <span>SMP</span>
        </div>
      </article>
    </section>
  );
}
