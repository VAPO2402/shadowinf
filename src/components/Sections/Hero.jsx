import React from "react";
import { ArrowRight, ArrowUpRight, BarChart3, Smile, Handshake, Shield, Trophy } from "lucide-react";

const Hero = ({
  badge,
  title,
  subtitle,
  primaryButton,
  secondaryButton,
  stats,
  className = "",
  titleColor = "from-slate-900 to-teal-600",
  primaryButtonColor = "#226b6d",
  secondaryButtonColor = "#226b6d",
  statsIconColor = "#226b6d"
}) => {
  const BadgeIcon = badge.icon;
  const PrimaryIcon = primaryButton.icon;
  const SecondaryIcon = secondaryButton.icon;

  return (
    <div className={`relative min-h-[66vh] flex items-center justify-center bg-white dev-hero pt-2 ${className}`}>
      <div className="text-center px-6 max-w-6xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
          <BadgeIcon size={16} style={{ color: badge.iconColor }} />
          <span className="text-sm font-medium" style={{ color: badge.iconColor }}>
            {badge.text}
          </span>
        </div>

        {/* Title */}
        <h1 className={`text-6xl md:text-7xl font-light mb-6 bg-gradient-to-r ${titleColor} bg-clip-text text-transparent`}>
          {title}
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl mx-auto">
          {subtitle}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            className="group px-8 py-4 text-white rounded-2xl font-medium text-lg transition-colors transition-transform duration-200 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
            style={{ backgroundColor: primaryButtonColor }}
            onClick={primaryButton.onClick}
          >
            <span className="flex items-center gap-2">
              {primaryButton.text}
              <PrimaryIcon size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </button>

          <button
            className="group flex items-center gap-3 px-8 py-4 border-2 rounded-2xl font-medium text-lg transition-colors transition-transform duration-200 hover:bg-[#f0f9ff] hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6]"
            style={{ color: secondaryButtonColor, borderColor: secondaryButtonColor }}
            onClick={secondaryButton.onClick}
          >
            <div className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center">
              <SecondaryIcon size={16} />
            </div>
            {secondaryButton.text}
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {stats.map((stat, index) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-colors duration-200"
              >
                <StatIcon size={24} style={{ color: statsIconColor }} className="mb-3 mx-auto" />
                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;
