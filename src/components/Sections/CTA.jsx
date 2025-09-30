import React from "react";
import { ArrowRight, Clock, Globe } from "lucide-react";

const CTA = ({
  badge,
  title,
  titleHighlight,
  subtitle,
  primaryButton,
  secondaryButton,
  className = "",
  backgroundGradient = "from-teal-700 to-teal-800",
  titleGradient = "from-white to-teal-300",
  patternOpacity = "opacity-10"
}) => {
  const BadgeIcon = badge.icon;
  const PrimaryIcon = primaryButton.icon;
  const SecondaryIcon = secondaryButton.icon;

  return (
    <section className={`py-6 px-6 relative overflow-hidden ${className}`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${backgroundGradient}`} />
      <div
        className={`absolute inset-0 ${patternOpacity}`}
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full backdrop-blur-sm border ${badge.backgroundColor} ${badge.borderColor} ${badge.textColor} mb-8`}>
          <BadgeIcon size={16} />
          <span className="text-sm font-medium">{badge.text}</span>
        </div>

        <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
          {title}
          <span className={`block bg-gradient-to-r ${titleGradient} bg-clip-text text-transparent`}>
            {titleHighlight}
          </span>
        </h2>

        <p className="text-xl text-white/80 mb-10 max-w-3xl mx-auto">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {/* Primary CTA */}
          <button
            className="group px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-white/30"
            style={{ 
              background: primaryButton.backgroundColor, 
              color: primaryButton.textColor 
            }}
            onClick={primaryButton.onClick}
          >
            <span className="flex items-center gap-2">
              {primaryButton.text}
              <PrimaryIcon size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          {/* Secondary CTA */}
          <button
            className={`px-10 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-teal-300/40 text-white ${secondaryButton.backgroundColor} ${secondaryButton.hoverColor} ${secondaryButton.activeColor} disabled:${secondaryButton.disabledColor} disabled:opacity-70 disabled:cursor-not-allowed`}
            onClick={secondaryButton.onClick}
          >
            <span className="flex items-center gap-2">
              <SecondaryIcon size={20} />
              {secondaryButton.text}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTA;
