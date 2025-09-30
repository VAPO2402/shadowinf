import React from 'react';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const ResultsShowcase = ({ title = 'Remarkable Results', description, cards, summaryTitle = 'Campaign Impact', summaryText }) => {
  const servicePathFor = (service) => {
    if (!service) return undefined;
    const key = String(service).trim().toLowerCase();
    const map = {
      'seo': '/search-engine-optimization',
      'smo': '/social-media-optimization',
      'ppc': '/pay-per-click',
      'website development': '/website-development',
      'web development': '/website-development',
      'website design': '/web-applications',
      'ecommerce': '/e-Commerce-website-development',
      'e-commerce': '/e-Commerce-website-development',
      'managed cloud services': '/managed-cloud-services',
      'cyber security': '/cyber-security-consulting',
      'informatica': '/informatica'
    };
    return map[key];
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          {description && (
            <p
              className="text-xl text-slate-600 max-w-3xl mx-auto"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {description}
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {cards?.map((item, index) => (
            <div key={index} className="group">
              <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 h-full transform-gpu will-change-transform hover:-translate-y-1.5">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-600 to-slate-600 rounded-2xl text-white font-bold text-xl mb-4 transition-transform duration-300 group-hover:scale-105">
                    {item.service}
                  </div>
                  {/* Percentage/metrics display removed as requested */}
                </div>
                <p
                  className="text-slate-600 leading-relaxed text-center"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {item.description}
                </p>
                {(item.href || item.to || servicePathFor(item.service)) && (
                  <div className="mt-6 flex justify-center">
                    <NavLink
                      to={item.href || item.to || servicePathFor(item.service)}
                      className="group/btn inline-flex items-center gap-2 px-5 py-2 rounded-lg font-medium border transition-colors transform-gpu will-change-transform hover:-translate-y-0.5"
                      style={{ borderColor: '#226b6d', color: '#226b6d' }}
                    >
                      {item.linkText || 'View Service'}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" />
                    </NavLink>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-slate-50 rounded-3xl p-8 lg:p-12">
          <div className="text-center">
            <TrendingUp className="w-16 h-16 text-teal-600 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-slate-900 mb-4">{summaryTitle}</h3>
            {summaryText && (
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">{summaryText}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsShowcase;


