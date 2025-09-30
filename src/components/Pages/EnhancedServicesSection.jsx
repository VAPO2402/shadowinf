import React, { useState } from 'react';
import { CheckCircle, ArrowUpRight, Monitor, Globe, Code, Palette, Zap, Braces, ShoppingBag } from 'lucide-react';

const EnhancedServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const services = [
    {
      name: "On‑page SEO",
      suffix: "Optimization",
      description: "Turn pages into high‑ranking magnets.",
      icon: Code,
      features: ["Entity coverage", "Internal linking", "Meta & headers", "UX patterns"],
      price: "Custom Pricing"
    },
    {
      name: "Technical SEO",
      suffix: "Foundations",
      description: "Fix what search engines care about.",
      icon: Monitor,
      features: ["Core Web Vitals", "Crawl & index controls", "Site architecture", "Structured data"],
      price: "Custom Pricing"
    },
    {
      name: "SEO Migration",
      suffix: "Replatform",
      description: "Redesign without losing hard‑won traffic.",
      icon: Monitor,
      features: ["Redirect mapping", "Parity checks", "Logs & QA", "Post‑launch monitoring"],
      price: "Custom Pricing"
    },
    {
      name: "Local SEO",
      suffix: "Maps",
      description: "Own the map pack in minutes.",
      icon: Globe,
      features: ["GBP optimization", "Citations & NAP", "Local pages", "Reviews & Q/A"],
      price: "Custom Pricing"
    },
    {
      name: "Link Building & PR",
      suffix: "Authority",
      description: "Earn links people trust and share.",
      icon: Zap,
      features: ["Prospecting & outreach", "Unlinked mentions", "Resource placements", "Brand PR"],
      price: "Custom Pricing"
    },
    {
      name: "Analytics & Reporting",
      suffix: "Measurement",
      description: "See SEO's impact on revenue.",
      icon: Braces,
      features: ["GA4/GSC setup", "Attribution & cohorts", "Custom dashboards", "Experiments"],
      price: "Custom Pricing"
    },
    {
      name: "Ecommerce SEO",
      suffix: "Stores",
      description: "Make product pages drive organic revenue.",
      icon: ShoppingBag,
      features: ["Faceted nav SEO", "Product schema", "PLP/PDP templates", "Internal search"],
      price: "Custom Pricing"
    },
    {
      name: "Content Strategy",
      suffix: "Editorial",
      description: "Topics that rank and convert reliably.",
      icon: Palette,
      features: ["Topic clusters", "Search intent mapping", "Content briefs", "Publishing cadence"],
      price: "Custom Pricing"
    },
    {
      name: "International SEO",
      suffix: "Global",
      description: "Scale SEO across markets with confidence.",
      icon: Globe,
      features: ["Hreflang & canonicals", "Market research", "Geo targeting", "Localized content"],
      price: "Custom Pricing"
    }
  ];

  return (
    <section className="py-24 px-6">
      <div className="responsive-container">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 mb-4 shadow-sm">
            <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
            What We Build
          </div>
          <h2 className="text-5xl md:text-6xl font-light mb-6 text-slate-900">
            Digital Experiences
          </h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            We craft exceptional digital solutions that drive growth, enhance user engagement, and deliver measurable business results
          </p>
        </div>

        <div className="seo-services-grid grid gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isHovered = hoveredCard === index;
            
            return (
              <div
                key={index}
                className="group cursor-pointer"
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`relative bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full min-h-[360px] md:min-h-[380px] overflow-hidden transform hover:-translate-y-1`}>
                  
                  {/* Animated background glow */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}
                    style={{ background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)` }}
                  />
                  
                  {/* Floating decoration */}
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500" 
                       style={{ background: `linear-gradient(135deg, ${service.color}30, ${service.color}10)` }} />
                  
                  <div className="relative z-10 flex flex-col h-full">
                    {/* Header with icon and title */}
                    <div className="flex items-start gap-3 md:gap-5 mb-3 md:mb-5">
                      <div
                        className={`w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center shadow-sm transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-300`}
                        style={{ background: `linear-gradient(135deg, #e6f4f6, #f3fafb)` }}
                      >
                        <IconComponent size={20} className="md:w-6 md:h-6" style={{ color: '#226b6d' }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 md:mb-2 min-h-[22px] md:min-h-[32px]">
                          <h3 className="text-sm md:text-2xl font-bold text-slate-900 transition-all duration-300 leading-tight group-hover:text-teal-700 group-hover:tracking-tight">
                            {service.name}
                          </h3>
                          {service.suffix && (
                            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 transition-colors group-hover:bg-teal-100">
                              {service.suffix}
                            </span>
                          )}
                        </div>
                        <p className="text-slate-600 leading-relaxed text-xs md:text-sm hidden md:block min-h-[20px] md:min-h-[24px]">{service.description}</p>
                        <p className="text-slate-600 leading-relaxed text-xs md:hidden min-h-[18px]">{service.description.substring(0, 60)}...</p>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-1.5 md:space-y-2 mb-3 md:mb-4 flex-1">
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <div 
                          key={idx} 
                          className="flex items-center gap-2 md:gap-3 text-slate-700 md:hidden"
                          style={{ transitionDelay: `${idx * 50}ms` }}
                        >
                          <CheckCircle 
                            size={14}
                            className="flex-shrink-0 text-teal-600"
                          />
                          <span className="font-medium text-xs">{feature}</span>
                        </div>
                      ))}
                      {service.features.map((feature, idx) => (
                        <div 
                          key={idx} 
                          className="hidden md:flex items-center gap-3 text-slate-700"
                          style={{ transitionDelay: `${idx * 50}ms` }}
                        >
                          <CheckCircle size={18} className="flex-shrink-0 text-teal-600" />
                          <span className="font-medium text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="h-px bg-slate-100 my-2 md:my-3" />

                    {/* Action area */}
                    <div className="flex items-center justify-between flex-col md:flex-row gap-2 md:gap-2 mt-auto">
                      <button
                        className="group/cta relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#226b6d] hover:bg-[#1a5a5c] shadow-sm hover:shadow-md ring-1 ring-teal-900/10 transition-all duration-200 active:translate-y-px text-sm md:text-base w-full md:w-auto justify-center md:justify-start"
                      >
                        <span>Explore</span>
                        <ArrowUpRight size={16} className="md:w-[18px] md:h-[18px] transition-transform group-hover/cta:translate-x-0.5" />
                      </button>
                      
                      <button
                        type="button"
                        className="px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-[11px] font-bold w-full md:w-auto text-center border bg-white text-teal-700 border-teal-200 hover:bg-teal-50 hover:border-teal-300 transition-colors"
                      >
                        {service.price}
                      </button>
                    </div>
                  </div>

                  {/* Hover ripple effect */}
                  {isHovered && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 w-0 h-0 rounded-full animate-ping"
                           style={{ 
                             background: `radial-gradient(circle, rgba(34,107,109,0.12) 0%, transparent 70%)`,
                             animation: 'ripple 0.5s ease-out'
                           }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <p className="text-slate-600 mb-6">Ready to transform your digital presence?</p>
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <span>Start Your Project</span>
            <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes ripple {
          0% { width: 0; height: 0; opacity: 1; }
          100% { width: 300px; height: 300px; opacity: 0; transform: translate(-50%, -50%); }
        }
        
        /* Match Modern Web Products responsive grid exactly */
        @media (max-width: 639px) {
          .seo-services-grid { grid-template-columns: 1fr; }
        }
        
        @media (min-width: 640px) and (max-width: 1023px) {
          .seo-services-grid { grid-template-columns: repeat(2, 1fr); }
        }
        
        @media (min-width: 1024px) {
          .seo-services-grid { grid-template-columns: repeat(3, 1fr); }
        }
      `}</style>
    </section>
  );
};

export default EnhancedServicesSection;


