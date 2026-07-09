import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { navigation, socialLinks } from "../../data/navigation";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => {
      document.body.classList.remove("menu-open");
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <>
      <header className="mobile-nav">
        <Link to="/" className="mobile-logo" onClick={() => setOpen(false)}>
          <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
        </Link>
        <button type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}>
          <Menu size={24} />
        </button>
      </header>

      <div className={`mobile-panel ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="mobile-panel__top">
          <img src="/logo/summon-wordmark.svg" alt="SUMMON" />
          <button type="button" aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={24} />
          </button>
        </div>
        <nav>
          {navigation.map((item) => (
            <NavLink
              key={item.id}
              className={({ isActive }) => (isActive ? "is-active" : "")}
              to={item.path}
              onClick={() => setOpen(false)}
            >
              <span>{item.number}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link
          className="mobile-panel__cta"
          to="/contact"
          onClick={() => {
            setOpen(false);
          }}
        >
          Book your Session
        </Link>
        <p>{socialLinks.join(" / ")}</p>
      </div>

      <Link className="mobile-bottom-cta" to="/contact">
        Book your Session
      </Link>
    </>
  );
}
