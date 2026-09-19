import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { VenueRulePart } from "../../types";

type TermsAccordionProps = {
  parts: VenueRulePart[];
};

export function TermsAccordion({ parts }: TermsAccordionProps) {
  const orderedParts = useMemo(
    () => [...parts].sort((a, b) => a.sections[0].number - b.sections[0].number),
    [parts]
  );
  const sectionIds = useMemo(
    () => orderedParts.flatMap((part) => part.sections.map((section) => section.id)),
    [orderedParts]
  );
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set([sectionIds[0]]));
  const allOpen = openIds.size === sectionIds.length;

  const toggleSection = (id: string) => {
    setOpenIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setOpenIds(allOpen ? new Set() : new Set(sectionIds));
  };

  return (
    <div className="terms-accordion">
      <div className="terms-accordion__tools">
        <nav aria-label="场地规则章节">
          {orderedParts.map((part) => (
            <a key={part.id} href={`#terms-${part.id}`}>{part.title}</a>
          ))}
        </nav>
        <button type="button" onClick={toggleAll}>
          {allOpen ? "收起全部" : "展开全部"}
          {allOpen ? <Minus size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
        </button>
      </div>

      {orderedParts.map((part) => (
        <section className="terms-part" id={`terms-${part.id}`} key={part.id}>
          <h3>{part.title}</h3>
          {part.sections.map((section) => {
            const isOpen = openIds.has(section.id);
            const panelId = `terms-panel-${section.id}`;
            return (
              <article className={`terms-section ${isOpen ? "is-open" : ""}`} key={section.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleSection(section.id)}
                >
                  <span>{String(section.number).padStart(2, "0")}</span>
                  <strong>{section.title}</strong>
                  {isOpen ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                </button>
                {isOpen && (
                  <ol id={panelId}>
                    {section.articles.map((article) => <li key={article}>{article}</li>)}
                  </ol>
                )}
              </article>
            );
          })}
        </section>
      ))}
    </div>
  );
}
