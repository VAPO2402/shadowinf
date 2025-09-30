import React from 'react';
import { Award, ExternalLink, MapPin, Linkedin, Facebook, Twitter, Youtube, Globe, Shield, Clock, Zap } from 'lucide-react';

const CaseStudyHero = ({ badge = 'Case Study', title, subtitle, location, category, websiteUrl, websiteLabel, rightContent, socialLinks = [], ctaButtons = [] }) => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-teal-50 pt-14 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Subtle floating icons to enrich the left side */}
            <div className="relative">
              <div className="pointer-events-none absolute -top-8 -left-6 w-10 h-10 text-teal-600/20 animate-bounce [animation-duration:3s]">
                <Zap className="w-10 h-10" />
              </div>
              <div className="pointer-events-none absolute -bottom-10 -right-4 w-10 h-10 text-slate-700/20 animate-pulse">
                <Shield className="w-10 h-10" />
              </div>
            </div>
            <div className="inline-flex items-center bg-white px-4 py-2 rounded-full shadow-sm">
              <span className="text-sm font-medium text-slate-600">{badge}</span>
            </div>

            {title && (
              <h1 className="text-5xl lg:text-6xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent leading-tight">
                {title}
              </h1>
            )}

            {(subtitle || location || category || websiteUrl) && (
              <div className="space-y-4">
                {subtitle && (
                  <h2 className="text-2xl font-semibold text-slate-800">{subtitle}</h2>
                )}
                <div className="space-y-3 text-slate-600">
                  {location && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                      <span>{location}</span>
                    </div>
                  )}
                  {category && (
                    <div className="flex items-center gap-3">
                      <Award className="w-5 h-5 text-teal-600" />
                      <span>{category}</span>
                    </div>
                  )}
                  {websiteUrl && (
                    <div className="flex items-center gap-3">
                      <ExternalLink className="w-5 h-5 text-teal-600" />
                      <a href={websiteUrl} target="_blank" rel="noreferrer" className="text-teal-600 hover:text-teal-700 transition-colors">
                        {websiteLabel || websiteUrl}
                      </a>
                    </div>
                  )}
                </div>

                {Array.isArray(socialLinks) && socialLinks.length > 0 && (
                  <div className="pt-2">
                    <div className="flex flex-wrap items-center gap-3">
                      {socialLinks.map((s, i) => {
                        if (!s?.href) return null;
                        const common = "inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5";
                        const iconClass = "w-5 h-5";
                        return (
                          <a key={i} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label || 'social link'} className={common}>
                            {s.type === 'linkedin' && <Linkedin className={iconClass} />}
                            {s.type === 'facebook' && <Facebook className={iconClass} />}
                            {s.type === 'twitter' && <Twitter className={iconClass} />}
                            {s.type === 'youtube' && <Youtube className={iconClass} />}
                            {(!s.type || s.type === 'website') && <Globe className={iconClass} />}
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
                {Array.isArray(ctaButtons) && ctaButtons.length > 0 && (
                  <div className="pt-4">
                    <div className="flex flex-wrap items-center gap-4">
                      {ctaButtons.map((btn, i) => (
                        <a
                          key={i}
                          href={btn.href}
                          target={btn.newTab ? '_blank' : undefined}
                          rel={btn.newTab ? 'noreferrer' : undefined}
                          className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl shadow-sm transition-all duration-200 ${btn.variant === 'secondary' ? 'bg-white text-slate-700 border border-slate-200 hover:border-teal-200 hover:shadow-md' : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-md'}`}
                        >
                          {btn.icon}
                          <span className="font-medium">{btn.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                {/* Feature icon row to reduce empty space and add interactivity */}
                <div className="pt-6">
                  <div className="grid grid-cols-3 gap-3 max-w-md">
                    <div className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
                      <Shield className="w-4 h-4 text-teal-600" />
                      <span className="text-sm text-slate-700">Secure</span>
                    </div>
                    <div className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
                      <Clock className="w-4 h-4 text-teal-600" />
                      <span className="text-sm text-slate-700">24/7</span>
                    </div>
                    <div className="group inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
                      <Zap className="w-4 h-4 text-teal-600" />
                      <span className="text-sm text-slate-700">Fast</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative">
            {/* Decorative accents */}
            <div className="pointer-events-none absolute -top-10 -right-10 w-40 h-40 bg-teal-500/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="pointer-events-none absolute -bottom-12 -left-8 w-48 h-48 bg-slate-700/10 rounded-full blur-3xl animate-pulse"></div>
            {/* Large animated concentric rings */}
            <div className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute rounded-full border border-teal-300/25 animate-spin" style={{ width: '28rem', height: '28rem', animationDuration: '18s' }}></div>
                <div className="absolute rounded-full border border-teal-300/20 animate-spin" style={{ width: '36rem', height: '36rem', animationDuration: '26s' }}></div>
                <div className="absolute rounded-full border border-slate-400/15 animate-spin" style={{ width: '44rem', height: '44rem', animationDuration: '34s', animationDirection: 'reverse' }}></div>
                {/* Ripple effects */}
                <div className="absolute rounded-full border border-teal-300/30 animate-ping" style={{ width: '20rem', height: '20rem' }}></div>
                <div className="absolute rounded-full border border-slate-300/20 animate-ping" style={{ width: '26rem', height: '26rem', animationDelay: '500ms' }}></div>
                {/* Revolving icons */}
                <div className="absolute" style={{ width: '36rem', height: '36rem', animation: 'spin 24s linear infinite' }}>
                  <div className="absolute top-1/2 left-1/2" style={{ transform: 'translate(-50%, -50%) rotate(0deg) translateX(18rem)' }}>
                    <Shield className="w-5 h-5 text-teal-600/60" />
                  </div>
                  <div className="absolute top-1/2 left-1/2" style={{ transform: 'translate(-50%, -50%) rotate(90deg) translateX(18rem)' }}>
                    <Clock className="w-5 h-5 text-slate-700/60" />
                  </div>
                  <div className="absolute top-1/2 left-1/2" style={{ transform: 'translate(-50%, -50%) rotate(180deg) translateX(18rem)' }}>
                    <Zap className="w-5 h-5 text-teal-600/60" />
                  </div>
                  <div className="absolute top-1/2 left-1/2" style={{ transform: 'translate(-50%, -50%) rotate(270deg) translateX(18rem)' }}>
                    <Globe className="w-5 h-5 text-slate-700/60" />
                  </div>
                </div>
              </div>
            </div>
            {/* Animated ping orbs */}
            <span className="pointer-events-none absolute -top-4 right-1/3 w-3 h-3 bg-teal-400 rounded-full animate-ping"></span>
            <span className="pointer-events-none absolute bottom-6 left-1/4 w-2.5 h-2.5 bg-slate-400 rounded-full animate-ping"></span>
            {/* Removed box overlays; keep only rings */}
            {rightContent}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyHero;


