import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = ({
  title,
  faqs,
  className = "",
  primaryColor = "#226b6d",
  backgroundColor = "#e6f4f6"
}) => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className={`py-6 px-6 faq-accordion-section ${className}`}>
      <div className="max-w-4xl mx-auto" style={{ maxWidth: '52rem' }}>
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-light mb-6">{title}</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`faq-item bg-white rounded-2xl border transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5 ${
                openFaq === index 
                  ? 'open border-teal-600 shadow-md' 
                  : 'border-slate-200 hover:border-teal-600'
              }`}
            >
              <button
                id={`faq-header-${index}`}
                aria-expanded={openFaq === index}
                aria-controls={`faq-panel-${index}`}
                className="w-full px-5 py-3 text-left flex justify-between items-center hover:bg-[#f0f9ff] transition-colors duration-500 rounded-2xl"
                style={{ backgroundColor: openFaq === index ? backgroundColor : 'white' }}
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
              >
                <span className="font-semibold text-lg text-slate-900">{faq.question}</span>
                <ChevronDown
                  size={24}
                  style={{ color: primaryColor }}
                  className={`transform transition-all duration-700 ${openFaq === index ? 'rotate-180' : ''}`}
                />
              </button>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-header-${index}`}
                className="faq-panel px-5 pb-3"
              >
                <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-3" />
                <p className="text-slate-600 leading-relaxed pr-8">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
