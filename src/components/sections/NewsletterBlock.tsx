import { useState } from "react";

export function NewsletterBlock() {
  const [message, setMessage] = useState("");

  return (
    <section className="newsletter-block">
      <div>Join the SUMMON community</div>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setMessage("请添加微信 summonhb 完成预约或咨询。");
        }}
      >
        <input aria-label="WeChat or Email" placeholder="Your WeChat / Email here" />
        <button type="submit" aria-label="Submit newsletter">→</button>
      </form>
      {message ? <p>{message}</p> : null}
    </section>
  );
}
