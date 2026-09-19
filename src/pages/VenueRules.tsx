import { ShieldCheck } from "lucide-react";
import { TermsAccordion } from "../components/interactive/TermsAccordion";
import { Footer } from "../components/layout/Footer";
import { ButtonLink } from "../components/ui/ButtonLink";
import { entryNotices, onSiteConfirmation, ruleMetadata, venueRuleParts } from "../data/venueRules";

export function VenueRules() {
  return (
    <div className="rules-document">
      <section className="section rules-document__header" aria-labelledby="venue-rules-title">
        <div>
          <p className="eyebrow">SUMMONSPACE / Rules file</p>
          <h1 id="venue-rules-title">场地规则与进场须知</h1>
          <p>购票、课程核销或进入运动区域前，请完整阅读本文件。</p>
          <ButtonLink to="/summon-space" variant="light">返回 SUMMON 场地</ButtonLink>
        </div>
        <dl>
          <div><dt>适用项目</dt><dd>{ruleMetadata.appliesTo}</dd></div>
          <div><dt>当前版本</dt><dd>{ruleMetadata.version}</dd></div>
          <div><dt>最后更新</dt><dd>{ruleMetadata.updatedAt}</dd></div>
        </dl>
      </section>

      <section className="section entry-notice" aria-labelledby="entry-notice-title">
        <div className="access-heading">
          <p className="eyebrow">Before entering</p>
          <h2 id="entry-notice-title">SUMMON 进场须知</h2>
          <p>以下为完整规则的核心摘要。未尽事项以本页完整规则、现场标识及工作人员的合理安全指令为准。</p>
        </div>
        <div className="entry-notice__grid">
          {entryNotices.map((item) => (
            <article key={item.id}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section venue-terms" aria-labelledby="venue-terms-heading">
        <div className="venue-terms__intro">
          <div>
            <p className="eyebrow">Terms / {ruleMetadata.version}</p>
            <h2 id="venue-terms-heading">{ruleMetadata.title}</h2>
          </div>
          <p>{ruleMetadata.introduction}</p>
          <p className="venue-terms__risk"><ShieldCheck aria-hidden="true" />{ruleMetadata.riskNotice}</p>
        </div>
        <TermsAccordion parts={venueRuleParts} />
        <div className="venue-terms__confirmation">
          <strong>现场确认</strong>
          <p>{onSiteConfirmation}</p>
          <ButtonLink to="/summon-space" variant="dark">返回场地页面</ButtonLink>
        </div>
      </section>

      <Footer />
    </div>
  );
}
