import React from 'react';
import { ChevronRight, Mail } from 'lucide-react';

const CTASection = ({ title, description, primaryLabel = 'Start Your Project', secondaryLabel = 'View More Cases', onPrimaryClick, onSecondaryClick }) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        {title && (
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
        )}
        {description && (
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">{description}</p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onPrimaryClick} className="inline-flex items-center gap-2 bg-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-teal-700 transition-colors shadow-lg">
            <Mail className="w-5 h-5" />
            {primaryLabel}
          </button>
          <button onClick={onSecondaryClick} className="inline-flex items-center gap-2 border-2 border-slate-300 text-slate-700 px-8 py-4 rounded-xl font-semibold hover:border-slate-400 transition-colors">
            {secondaryLabel}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;


