import React from 'react';

const CaseStudyTabs = ({ tabs, activeTab, onChange }) => {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-center">
          <div className="w-full md:w-auto border border-slate-200 bg-white/70 backdrop-blur rounded-2xl shadow-sm p-2 sm:p-3">
            <nav className="flex flex-wrap gap-2 sm:gap-3 md:gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onChange(tab.id)}
                  className={`relative px-5 py-2.5 text-sm font-semibold rounded-xl border transition-all duration-300 ease-out focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${
                    activeTab === tab.id
                      ? 'bg-teal-50 text-teal-700 border-teal-500 shadow translate-y-[-1px]'
                      : 'text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50 hover:text-slate-900 hover:-translate-y-[1px] hover:shadow'
                  }`}
                  aria-current={activeTab === tab.id ? 'page' : undefined}
                >
                  <span className="relative z-10">{tab.label}</span>
                  {activeTab === tab.id && (
                    <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-teal-600 transition-all duration-300"></span>
                  )}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyTabs;


