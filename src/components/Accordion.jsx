import { useState } from 'react';
import '../css/accordion.css';

function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  
  const toggleItem = (index) => {
    if (openIndex === index) {
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="accordion">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`accordion-item ${openIndex === index ? 'open' : ''}`}
        >
          <button
            className="accordion-header"
            onClick={() => toggleItem(index)}
            aria-expanded={openIndex === index}
            aria-controls={`accordion-panel-${index}`}
          >
            <span className="accordion-title">{item.title}</span>
            <span 
              className="accordion-icon" 
              aria-hidden="true"
            >
              {openIndex === index ? '−' : '+'}
            </span>
          </button>
          
          <div 
            id={`accordion-panel-${index}`}
            className="accordion-content"
            aria-hidden={openIndex !== index}
          >
            <div className="accordion-body">
              {item.content}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Accordion;