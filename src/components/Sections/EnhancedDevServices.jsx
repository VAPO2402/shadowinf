import React, { useState } from 'react';
import { CheckCircle, ArrowUpRight, Braces, Server, Blocks, Box, FileCode, ShoppingBag, Database, Code2, BrainCircuit } from 'lucide-react';

const EnhancedDevServices = ({
  badge,
  title,
  subtitle,
  services,
  ctaText,
  ctaButton,
  className = ""
}) => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <section className={`py-16 lg:py-24 px-4 sm:px-6 overflow-x-hidden ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 mb-4 shadow-sm">
            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
            {badge.text}
          </div>
          <h2 className="text-4xl md:text-5xl font-light mb-4 lg:mb-6 text-slate-900">
            {title}
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Grid with proper responsive breakpoints */}
        <div className="dev-services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon || Box;
            const isHovered = hoveredCard === index;
            return (
              <div
                key={index}
                className="group cursor-pointer min-w-0"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`relative bg-white rounded-xl lg:rounded-2xl p-4 sm:p-5 lg:p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full overflow-hidden transform hover:-translate-y-1 min-w-0
                  min-h-[300px] sm:min-h-[320px] lg:min-h-[360px]`}>
                  
                  <div
                    className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}
                    style={{ background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)` }}
                  />

                  <div className="absolute -top-6 -right-6 sm:-top-8 sm:-right-8 w-24 h-24 sm:w-32 sm:h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500"
                       style={{ background: `linear-gradient(135deg, ${service.color}30, ${service.color}10)` }} />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header Section */}
                    <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-lg lg:rounded-xl flex items-center justify-center shadow-sm transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-300`}
                           style={{ background: `linear-gradient(135deg, #e6f4f6, #f3fafb)` }}>
                        <IconComponent className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:w-7" style={{ color: '#226b6d' }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                          <h3 className="text-base sm:text-lg lg:text-xl font-bold text-slate-900 transition-all duration-300 leading-tight group-hover:text-teal-700 truncate">
                            {service.name}
                          </h3>
                          {service.suffix && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 transition-colors group-hover:bg-teal-100 w-fit">
                              {service.suffix}
                            </span>
                          )}
                        </div>
                        {/* Responsive description */}
                        <p className="text-slate-600 leading-relaxed text-xs sm:text-sm lg:hidden">
                          {service.shortDescription}
                        </p>
                        <p className="text-slate-600 leading-relaxed text-sm hidden lg:block">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    {/* Features Section */}
                    <div className="space-y-1.5 sm:space-y-2 mb-4 flex-1">
                      {/* Show 2 features on small screens, all on larger */}
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 sm:gap-3 text-slate-700 lg:hidden" style={{ transitionDelay: `${idx * 50}ms` }}>
                          <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:w-4 flex-shrink-0 text-teal-600" />
                          <span className="font-medium text-xs sm:text-sm truncate">{feature}</span>
                        </div>
                      ))}
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="hidden lg:flex items-center gap-3 text-slate-700" style={{ transitionDelay: `${idx * 50}ms` }}>
                          <CheckCircle className="w-4 h-4 flex-shrink-0 text-teal-600" />
                          <span className="font-medium text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-slate-100 my-3" />

                    {/* Action Section */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-2 mt-auto">
                      <button className="group/cta relative inline-flex items-center gap-2 px-4 py-2.5 sm:px-5 rounded-xl font-semibold text-white bg-[#226b6d] hover:bg-[#1a5a5c] shadow-sm hover:shadow-md ring-1 ring-teal-900/10 transition-all duration-200 active:translate-y-px text-sm w-full sm:w-auto justify-center">
                        <span>Explore</span>
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5" />
                      </button>
                      <button type="button" className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold w-full sm:w-auto text-center border bg-white text-teal-700 border-teal-200 hover:bg-teal-50 hover:border-teal-300 transition-colors">
                        {service.price}
                      </button>
                    </div>
                  </div>

                  {isHovered && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 w-0 h-0 rounded-full animate-ping"
                           style={{ background: `radial-gradient(circle, rgba(34,107,109,0.12) 0%, transparent 70%)`, animation: 'ripple 0.5s ease-out' }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16 lg:mt-20">
          <p className="text-slate-600 mb-6 text-sm sm:text-base">{ctaText}</p>
          <button 
            className="inline-flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 text-sm sm:text-base"
            onClick={ctaButton.onClick}
          >
            <span>{ctaButton.text}</span>
            <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes ripple {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 300px; height: 300px; opacity: 0; transform: translate(-50%, -50%); }
        }
        
        /* Custom media queries for fine-tuned control */
        @media (max-width: 639px) {
          .dev-services-grid { grid-template-columns: 1fr; }
        }
        
        @media (min-width: 640px) and (max-width: 1023px) {
          .dev-services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        
        @media (min-width: 1024px) {
          .dev-services-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
};

export default EnhancedDevServices;
