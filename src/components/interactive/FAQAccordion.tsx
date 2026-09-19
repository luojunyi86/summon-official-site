import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";
import type { FaqItem } from "../../types";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? "");

  return (
    <div className="faq-grid">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <article className="faq-item" key={item.id}>
            <button type="button" aria-expanded={open} aria-controls={`faq-${item.id}`} onClick={() => setOpenId(open ? "" : item.id)}>
              <span>{item.category}</span>
              <strong>{item.question}</strong>
              <Plus className={open ? "is-open" : ""} size={24} aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={`faq-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <p>{item.answer}</p>
                  {item.href && item.linkLabel ? <Link to={item.href}>{item.linkLabel} →</Link> : null}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </article>
        );
      })}
    </div>
  );
}
