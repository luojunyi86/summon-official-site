import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "../../data/services";
import { ButtonLink } from "../ui/ButtonLink";

export function ServiceSelector({ onBook }: { onBook: () => void }) {
  const [activeId, setActiveId] = useState(services[0].id);
  const active = services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section className="section service-selector">
      <div className="service-banner">
        <span>↓</span>
        <h2>Choose your way to skate</h2>
        <span>↓</span>
      </div>
      <div className="service-layout">
        <div className="service-tabs">
          {services.map((service) => (
            <button key={service.id} type="button" className={service.id === activeId ? "is-active" : ""} onClick={() => setActiveId(service.id)}>
              <strong>{service.title}</strong>
              <span>{service.duration}</span>
            </button>
          ))}
          <ButtonLink variant="purple" onClick={onBook}>Book your Session</ButtonLink>
          <p>添加微信 {active ? "summonhb" : ""}</p>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active.id} className="service-stage" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.28, ease: "easeOut" }}>
            <figure>
              <img src={active.imageSet[0]} alt={active.title} />
            </figure>
            <div className="service-details">
              <p className="eyebrow">Description</p>
              <h3>{active.title}</h3>
              <strong>{active.subtitle}</strong>
              {active.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <span className="price-pill">{active.priceLabel}</span>
            </div>
            <aside className="service-includes">
              <p>Session includes</p>
              {active.includes.map((item) => <span key={item}>{item}</span>)}
              <ButtonLink variant="dark" onClick={onBook}>{active.ctaLabel}</ButtonLink>
            </aside>
            <figure className="service-preview">
              <img src={active.imageSet[1]} alt={`${active.title} preview`} />
            </figure>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
