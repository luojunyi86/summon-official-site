import { useState } from "react";
import { contact } from "../../data/contact";
import { ButtonLink } from "../ui/ButtonLink";

export function ContactForm({ onWechat }: { onWechat: () => void }) {
  const [status, setStatus] = useState("");

  return (
    <section id="contact" className="section contact-section" data-section>
      <div className="map-card">
        <p className="eyebrow">Map</p>
        <h2>{contact.venue}</h2>
        <p>{contact.address}</p>
        <p>{contact.metro}</p>
        <ButtonLink href={contact.mapUrl} variant="dark">Open Map</ButtonLink>
      </div>
      <form
        className="contact-form"
        onSubmit={(event) => {
          event.preventDefault();
          setStatus("请添加微信 summonhb 完成预约或咨询。");
        }}
      >
        <p className="eyebrow">Contact SUMMON</p>
        <h2>预约体验课、咨询课程、活动合作、品牌合作，都从这里开始。</h2>
        <label>姓名<input required name="name" /></label>
        <label>联系方式<input required name="phone" /></label>
        <label>微信号<input name="wechat" /></label>
        <label>咨询类型<select name="type">{contact.inquiryTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
        <label className="full">留言<textarea name="message" rows={5} /></label>
        <label className="check full"><input type="checkbox" required /> 我已了解滑板运动存在一定运动风险。</label>
        <label className="check full"><input type="checkbox" /> 我希望接收 SUMMON 的课程与活动更新。</label>
        <button className="submit-button" type="submit">Send message</button>
        {status ? <p className="form-status">{status}</p> : null}
      </form>
      <aside className="connect-card">
        <div>
          <h2>Let’s Connect!</h2>
          <p>{contact.socials.join(" / ")}</p>
        </div>
        <div className="brand-card">
          <strong>SUMMON.</strong>
          <span>ANSWER THE CALL</span>
          <p>微信：{contact.wechat}</p>
          <p>{contact.address}</p>
          <p>地铁：{contact.metro}</p>
          <button type="button" onClick={onWechat}>Add WeChat</button>
        </div>
      </aside>
    </section>
  );
}
