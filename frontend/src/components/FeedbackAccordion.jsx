import React, { useState } from 'react';
import { ChevronDown, AlertCircle, CheckCircle, Info } from 'lucide-react';

const getIcon = (type) => {
  switch (type) {
    case 'success': return <CheckCircle size={18} color="#10B981" />;
    case 'warning': return <AlertCircle size={18} color="#F59E0B" />;
    default: return <Info size={18} color="var(--accent-primary)" />;
  }
};

function AccordionItem({ title, content, type }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="accordion-item">
      <button 
        className="accordion-header" 
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <div className="accordion-title-wrapper">
          {getIcon(type)}
          <span>{title}</span>
        </div>
        <div className={`accordion-icon-wrapper ${isOpen ? 'open' : ''}`}>
          <ChevronDown size={20} />
        </div>
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        {content}
      </div>
    </div>
  );
}

export function FeedbackAccordion({ feedbacks }) {
  return (
    <div className="feedback-container">
      <h3 className="chart-title">Detailed Feedback</h3>
      {feedbacks.map((fb, idx) => (
        <AccordionItem key={idx} {...fb} />
      ))}
    </div>
  );
}
