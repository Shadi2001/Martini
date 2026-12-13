import { useId, useState } from 'react';

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const id = useId();

  return (
    <div>
      {items.map(({ q, a }, index) => {
        const open = openIndex === index;
        const answerId = `${id}-${index}`;

        return (
          <article key={q} className={open ? 'active' : ''}>
            <button type="button" aria-expanded={open} aria-controls={answerId} onClick={() => setOpenIndex(open ? -1 : index)}>
              <span>{q}</span><b aria-hidden="true">{open ? '−' : '+'}</b>
            </button>
            <p id={answerId} hidden={!open}>{a}</p>
          </article>
        );
      })}
    </div>
  );
}
