import React from "react";
import { NavLink } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";

const ClientList = ({
  badge,
  title,
  subtitle,
  clients,
  ctaButton,
  backgroundImage = null,
  className = "",
  titleColor = "from-slate-900 to-teal-600",
  primaryColor = "#226b6d"
}) => {
  const BadgeIcon = badge.icon;
  const CtaIcon = ctaButton.icon;

  return (
    <section className={`testimonials-section relative overflow-hidden ${className}`}>
      {backgroundImage && (
        <div 
          className="absolute inset-0 opacity-[0.07]" 
          style={{ 
            backgroundImage: `url(${backgroundImage})`, 
            backgroundRepeat: 'repeat' 
          }} 
        />
      )}
      <div className="relative responsive-container">
        <div className="text-center mb-6">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-2"
            style={{ background: badge.backgroundColor, color: badge.iconColor }}
          >
            <BadgeIcon size={16} fill="currentColor" />
            {badge.text}
          </div>
          <h3 className="content-title font-light text-4xl md:text-5xl">
            <span className={`bg-gradient-to-r ${titleColor} bg-clip-text text-transparent`}>
              {title}
            </span>
          </h3>
          <p className="mt-2 text-slate-600">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-12 md:gap-y-10 client-list-grid">
          {clients.map((client, idx) => (
            <div key={idx} className="group relative p-2.5 rounded-xl transition-all client-logo-item">
              <img
                src={client.image}
                alt={client.name}
                className="h-16 md:h-20 w-auto max-w-[200px] object-contain opacity-90 group-hover:opacity-100 group-hover:scale-[1.04] transition-all duration-300 ease-out"
              />
              {client.countries && client.countries.length > 0 && (
                <div className="mt-2 hidden md:flex justify-center gap-1">
                  {client.countries.slice(0, 2).map((country, i) => (
                    <span
                      key={i}
                      className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/80 border border-slate-200 text-slate-700 shadow-sm backdrop-blur"
                    >
                      {country}
                    </span>
                  ))}
                  {client.countries.length > 2 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/80 border border-slate-200 text-slate-700 shadow-sm backdrop-blur">
                      +{client.countries.length - 2}
                    </span>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <NavLink
            to={ctaButton.href}
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-medium transition-colors transition-transform duration-200 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
            style={{ backgroundColor: primaryColor }}
          >
            <span>{ctaButton.text}</span>
            <CtaIcon size={18} className="group-hover:translate-x-1 transition-transform" />
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default ClientList;
