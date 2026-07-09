import { Link } from "react-router-dom";
import { contact } from "../../data/contact";

export function Footer() {
  const links = [
    { label: "FAQs", to: "/summon-space" },
    { label: "Privacy Policy", to: "/contact" },
    { label: "Terms", to: "/contact" },
    { label: "Contact", to: "/contact" }
  ];

  return (
    <footer className="footer-grid">
      <div className="footer-block footer-block--brand">
        <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
        <strong>ANSWER THE CALL</strong>
      </div>
      <div className="footer-links">
        {links.map((item) => (
          <Link key={item.label} to={item.to}>
            {item.label}
          </Link>
        ))}
      </div>
      <div className="footer-contact">
        <p>微信：{contact.wechat}</p>
        <p>{contact.address}</p>
        <p>{contact.venue} / {contact.metro}</p>
        <p>{contact.socials.join(" / ")}</p>
      </div>
      <div className="footer-pixels" aria-hidden="true">
        {Array.from({ length: 16 }).map((_, index) => (
          <i key={index} />
        ))}
      </div>
      <p className="footer-copy">© 2026 SUMMON</p>
    </footer>
  );
}
