import { ArrowUpRight, Globe2, Instagram, MessageCircle, Music2 } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { navigation, socialLinks } from "../../data/navigation";

export function SidebarNav() {
  const socialIcons = [Instagram, MessageCircle, Music2, MessageCircle];

  return (
    <aside className="sidebar-nav" aria-label="Primary">
      <NavLink className="sidebar-logo" to="/" aria-label="SUMMON home" end>
        <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
        <span>ANSWER THE CALL</span>
      </NavLink>

      <nav className="sidebar-nav__links">
        {navigation.map((item) => (
          <NavLink
            key={item.id}
            className={({ isActive }) => `sidebar-card sidebar-card--${item.color} ${isActive ? "is-active" : ""}`}
            to={item.path}
          >
            <span className="sidebar-card__number">{item.number}</span>
            <strong>{item.label}</strong>
            <ArrowUpRight size={32} strokeWidth={2.4} aria-hidden="true" />
          </NavLink>
        ))}
      </nav>

      <Link to="/contact" className="sidebar-book">
        Book your Session
      </Link>

      <div className="sidebar-meta">
        <div className="sidebar-language" aria-label="Language">
          <span>中文 / EN</span>
          <Globe2 size={42} strokeWidth={2.2} aria-hidden="true" />
        </div>
        <div className="sidebar-social" aria-label="Social links">
          {socialLinks.map((social) => (
            <Link key={social} to="/contact" aria-label={social} title={social}>
              {(() => {
                const Icon = socialIcons[socialLinks.indexOf(social)] ?? MessageCircle;
                return <Icon size={36} strokeWidth={2.4} aria-hidden="true" />;
              })()}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
