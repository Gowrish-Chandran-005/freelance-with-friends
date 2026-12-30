import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: AccordionEntry[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${item.id ?? index}`;
        const buttonId = `faq-btn-${item.id ?? index}`;

        return (
          <div
            key={item.id ?? item.question}
            className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}
          >
            <h3 className="faq-question-heading">
              <button
                id={buttonId}
                type="button"
                className="faq-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span>{item.question}</span>
                <ChevronDown
                  size={20}
                  className={`faq-chevron ${isOpen ? 'faq-chevron-open' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={`faq-collapse ${isOpen ? 'faq-collapse-open' : ''}`}
            >
              <div className="faq-collapse-inner">
                <div className="faq-panel">
                  <p>{item.answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
