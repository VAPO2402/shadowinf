import React, { useState } from 'react';
import { CheckCircle, ArrowUpRight, MessageCircle, Users, Megaphone, BarChart3, Calendar, Sparkles, ShoppingBag, Camera, Globe } from 'lucide-react';

const EnhancedSMOServicesSection = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  // Ordered by current demand and trends (1 highest)
  const services = [
    {
      name: "Content Creation",
      suffix: "Creatives",
      description: "Thumb‑stopping posts, reels, and stories.",
      icon: Camera,
      features: ["Short‑form video", "Carousels & stories", "Copy & hooks", "Brand templates"],
      price: "Custom Pricing",
      color: '#2DD4BF'
    },
    {
      name: "Social Advertising",
      suffix: "Paid",
      description: "Amplify reach and drive conversions.",
      icon: Megaphone,
      features: ["Audience building", "Creative testing", "Retargeting", "Lead & sales funnels"],
      price: "Custom Pricing",
      color: '#F59E0B'
    },
    {
      name: "Influencer Marketing",
      suffix: "Creators",
      description: "Partner with the voices your audience trusts.",
      icon: Users,
      features: ["Creator discovery", "Negotiation & briefs", "Whitelisting", "Performance tracking"],
      price: "Custom Pricing",
      color: '#60A5FA'
    },
    {
      name: "Community Management",
      suffix: "Engagement",
      description: "Replies, moderation, and proactive conversations.",
      icon: MessageCircle,
      features: ["Inbox & comments", "UGC seeding", "Crisis handling", "Reviews & mentions"],
      price: "Custom Pricing",
      color: '#22C55E'
    },
    {
      name: "Content Calendar",
      suffix: "Planning",
      description: "Monthly roadmap for consistent posting.",
      icon: Calendar,
      features: ["Themes & pillars", "Cadence & timing", "Asset pipeline", "Approval workflows"],
      price: "Custom Pricing",
      color: '#34D399'
    },
    {
      name: "Analytics & Reporting",
      suffix: "Measurement",
      description: "See what content drives action.",
      icon: BarChart3,
      features: ["Dashboards", "KPI tracking", "Attribution", "Insights & experiments"],
      price: "Custom Pricing",
      color: '#A78BFA'
    },
    {
      name: "UGC Programs",
      suffix: "Advocacy",
      description: "Activate customers to create for you.",
      icon: Sparkles,
      features: ["Ambassador playbooks", "Contests & prompts", "Repurposing", "Rights management"],
      price: "Custom Pricing",
      color: '#22D3EE'
    },
    {
      name: "Social Commerce",
      suffix: "Shops",
      description: "Turn feeds into storefronts.",
      icon: ShoppingBag,
      features: ["Shop setup", "Product tagging", "Checkout flows", "Catalog sync"],
      price: "Custom Pricing",
      color: '#FB7185'
    },
    {
      name: "Platform Strategy & Optimization",
      suffix: "Profiles",
      description: "Optimize profiles and presence for each channel.",
      icon: Globe,
      features: ["Account audits", "Bio & highlights", "Brand voice", "Platform guidelines"],
      price: "Custom Pricing",
      color: '#38BDF8'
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
          <h2 className="text-5xl md:text-6xl font-light mb-6 text-slate-900">Social‑First Services</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">High‑impact social programs that lead with content, community, and outcomes</p>
        </div>

        <div className="seo-services-grid grid gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            const isHovered = hoveredCard === index;
            return (
              <div key={index} className="group cursor-pointer" onMouseEnter={() => setHoveredCard(index)} onMouseLeave={() => setHoveredCard(null)}>
                <div className={`relative bg-white rounded-xl md:rounded-2xl p-4 md:p-6 border border-slate-200 shadow-sm hover:shadow-lg transition-all duration-300 h-full min-h-[360px] md:min-h-[380px] overflow-hidden transform hover:-translate-y-1`}>
                  <div className={`absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} style={{ background: `linear-gradient(135deg, ${service.color}20, ${service.color}10)` }} />
                  <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-500" style={{ background: `linear-gradient(135deg, ${service.color}30, ${service.color}10)` }} />
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex items-start gap-3 md:gap-5 mb-3 md:mb-5">
                      <div className={`w-10 h-10 md:w-14 md:h-14 rounded-lg md:rounded-xl flex items-center justify-center shadow-sm transform group-hover:scale-105 group-hover:rotate-1 transition-all duration-300`} style={{ background: `linear-gradient(135deg, #e6f4f6, #f3fafb)` }}>
                        <IconComponent size={20} className="md:w-6 md:h-6" style={{ color: '#226b6d' }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1 md:mb-2 min-h-[22px] md:min-h-[32px]">
                          <h3 className="text-sm md:text-2xl font-bold text-slate-900 transition-all duration-300 leading-tight group-hover:text-teal-700 group-hover:tracking-tight">{service.name}</h3>
                          {service.suffix && (
                            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 transition-colors group-hover:bg-teal-100">{service.suffix}</span>
                          )}
                        </div>
                        <p className="text-slate-600 leading-relaxed text-xs md:text-sm hidden md:block min-h-[20px] md:min-h-[24px]">{service.description}</p>
                        <p className="text-slate-600 leading-relaxed text-xs md:hidden min-h-[18px]">{service.description.substring(0, 60)}...</p>
                      </div>
                    </div>
                    <div className="space-y-1.5 md:space-y-2 mb-3 md:mb-4 flex-1">
                      {service.features.slice(0, 2).map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 md:gap-3 text-slate-700 md:hidden" style={{ transitionDelay: `${idx * 50}ms` }}>
                          <CheckCircle size={14} className="flex-shrink-0 text-teal-600" />
                          <span className="font-medium text-xs">{feature}</span>
                        </div>
                      ))}
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="hidden md:flex items-center gap-3 text-slate-700" style={{ transitionDelay: `${idx * 50}ms` }}>
                          <CheckCircle size={18} className="flex-shrink-0 text-teal-600" />
                          <span className="font-medium text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="h-px bg-slate-100 my-2 md:my-3" />
                    <div className="flex items-center justify-between flex-col md:flex-row gap-2 md:gap-2 mt-auto">
                      <button className="group/cta relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#226b6d] hover:bg-[#1a5a5c] shadow-sm hover:shadow-md ring-1 ring-teal-900/10 transition-all duration-200 active:translate-y-px text-sm md:text-base w-full md:w-auto justify-center md:justify-start">
                        <span>Explore</span>
                        <ArrowUpRight size={16} className="md:w-[18px] md:h-[18px] transition-transform group-hover/cta:translate-x-0.5" />
                      </button>
                      <button type="button" className="px-3 py-1.5 md:px-4 md:py-2 rounded-full text-[10px] md:text-[11px] font-bold w-full md:w-auto text-center border bg-white text-teal-700 border-teal-200 hover:bg-teal-50 hover:border-teal-300 transition-colors">
                        {service.price}
                      </button>
                    </div>
                  </div>
                  {isHovered && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute top-1/2 left-1/2 w-0 h-0 rounded-full animate-ping" style={{ background: `radial-gradient(circle, rgba(34,107,109,0.12) 0%, transparent 70%)`, animation: 'ripple 0.5s ease-out' }} />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-20">
          <p className="text-slate-600 mb-6">Ready to grow your brand on social?</p>
          <button className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            <span>Start Your SMO Program</span>
            <ArrowUpRight size={20} className="group-hover:rotate-45 transition-transform duration-300" />
          </button>
        </div>
      </div>

      <style>{`
        @keyframes ripple { 0% { width: 0; height: 0; opacity: 1; } 100% { width: 300px; height: 300px; opacity: 0; transform: translate(-50%, -50%); } }
        @media (max-width: 639px) { .seo-services-grid { grid-template-columns: 1fr; } }
        @media (min-width: 640px) and (max-width: 1023px) { .seo-services-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { .seo-services-grid { grid-template-columns: repeat(3, 1fr); } }
      `}</style>
    </section>
  );
};

export default EnhancedSMOServicesSection;



