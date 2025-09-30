import React from "react";
import { ArrowRight, BarChart3, Smile, Timer, Zap, Shield, Handshake } from "lucide-react";

const WhyUs = ({
  title,
  subtitle,
  features,
  stats,
  ctaButton,
  className = "",
  primaryColor = "#226b6d",
  ringColor = "#e6f4f6",
  titleColor = "from-slate-900 to-teal-600"
}) => {
  const CtaIcon = ctaButton.icon;

  return (
    <section className={`why-us-section ${className}`}>
      <div className="responsive-container">
        <div className="text-center mb-6">
          <h2 className="text-4xl md:text-5xl font-light mb-3">{title}</h2>
          <p className="text-base text-slate-600">{subtitle}</p>
        </div>

        <div className="why-us-grid">
          {features.map((feature, index) => {
            const FeatureIcon = feature.icon;
            return (
              <div key={index} className="group bg-white p-6 rounded-2xl border border-slate-200 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-4 mb-2">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow ring-4"
                    style={{ ringColor, backgroundColor: primaryColor }}
                  >
                    <FeatureIcon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0f172a]">{feature.title}</h3>
                  </div>
                </div>
                <p className="text-slate-700 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 relative bg-white border border-slate-200 py-6 px-6 md:px-10 rounded-2xl overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-700 via-teal-500 to-teal-700 opacity-80" />
          <div className="stats-grid items-center sm:divide-x sm:divide-slate-100">
            {stats.map((stat, index) => {
              const StatIcon = stat.icon;
              return (
                <div key={index} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center shadow ring-4"
                    style={{ background: ringColor }}
                  >
                    <StatIcon size={22} style={{ color: primaryColor }} />
                  </div>
                  <div>
                    <div className="text-3xl md:text-4xl font-extrabold leading-none tracking-tight text-slate-900">{stat.value}</div>
                    <div className="text-[11px] md:text-xs text-slate-500 uppercase tracking-wide">{stat.label}</div>
                  </div>
                </div>
              );
            })}
            <div className="sm:text-right">
              <a
                href={ctaButton.href}
                aria-label={ctaButton.text}
                className="group inline-flex items-center gap-2 px-5 py-2 rounded-xl font-semibold border-2 hover:shadow transition-all"
                style={{ color: primaryColor, borderColor: primaryColor }}
              >
                <span>{ctaButton.text}</span>
                <CtaIcon size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
