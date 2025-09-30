import React from "react";
import { ArrowRight, Shield, Wrench, RefreshCcw, CheckCircle, Zap, Clock, Server, Database, FileCode } from "lucide-react";

const MaintenanceMigration = ({
  badge,
  title,
  subtitle,
  maintenance,
  migration,
  ctaButton,
  className = "",
  primaryColor = "#226b6d",
  ringColor = "#e6f4f6"
}) => {
  const BadgeIcon = badge.icon;
  const MaintenanceIcon = maintenance.icon;
  const MigrationIcon = migration.icon;
  const CtaIcon = ctaButton.icon;

  return (
    <section className={`py-6 px-6 bg-white ${className}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-3"
            style={{ background: badge.backgroundColor, color: badge.iconColor }}
          >
            <BadgeIcon size={16} />
            {badge.text}
          </div>
          <h2 className="text-4xl md:text-5xl font-light mb-4">{title}</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Maintenance Card */}
          <div className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-center gap-4 mb-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow ring-4"
                style={{ ringColor, backgroundColor: primaryColor }}
              >
                <MaintenanceIcon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f172a]">{maintenance.title}</h3>
            </div>
            <p className="text-slate-700 mb-4 text-sm">{maintenance.description}</p>
            <ul className="space-y-2 text-sm text-slate-700">
              {maintenance.features.map((feature, index) => {
                const FeatureIcon = feature.icon;
                return (
                  <li key={index} className="flex items-start gap-2">
                    <FeatureIcon size={16} style={{ color: primaryColor }} /> 
                    {feature.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Migration Card */}
          <div className="group bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-center gap-4 mb-3">
              <div 
                className="w-12 h-12 rounded-xl flex items-center justify-center shadow ring-4"
                style={{ ringColor, backgroundColor: primaryColor }}
              >
                <MigrationIcon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold text-[#0f172a]">{migration.title}</h3>
            </div>
            <p className="text-slate-700 mb-4 text-sm">{migration.description}</p>
            <ul className="space-y-2 text-sm text-slate-700">
              {migration.features.map((feature, index) => {
                const FeatureIcon = feature.icon;
                return (
                  <li key={index} className="flex items-start gap-2">
                    <FeatureIcon size={16} style={{ color: primaryColor }} /> 
                    {feature.text}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="text-center mt-10">
          <button 
            className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-medium transition-colors transition-transform duration-200 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
            style={{ backgroundColor: primaryColor }}
          >
            <span>{ctaButton.text}</span>
            <CtaIcon size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default MaintenanceMigration;
