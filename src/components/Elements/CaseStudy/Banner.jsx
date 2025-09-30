import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, BarChart3, Smile, Handshake, Shield, Trophy } from "lucide-react";

class ClientsLogo1 extends React.Component {
  render() {
    const badge = { icon: BarChart3, text: "Case Studies", iconColor: "#226b6d" };
    const title = "Unveiling the Path to Digital Excellence";
    const subtitle = "Explore success stories across E‑commerce, Logistics, Education, Healthcare, Real Estate and more—see how we turn ideas into measurable impact.";
    const primaryButton = { text: "Explore Case Studies", onClick: () => { const el = document.getElementById("case-grid"); if (el) el.scrollIntoView({ behavior: "smooth" }); }, icon: ArrowRight };
    const stats = [
      { value: "150+", label: "Projects", icon: Trophy },
      { value: "25+", label: "Industries", icon: Shield },
      { value: "98%", label: "Satisfaction", icon: Smile },
      { value: "10+", label: "Years", icon: Handshake }
    ];

    const BadgeIcon = badge.icon;
    const PrimaryIcon = primaryButton.icon;
    

    const AnimatedStat = ({ valueText, label }) => {
      // Extract numeric target and suffix (e.g., 150+
      const match = String(valueText).match(/^(\d+)(.*)$/);
      const target = match ? parseInt(match[1], 10) : 0;
      const suffix = match ? match[2] : "";
      const [current, setCurrent] = useState(0);
      const startedRef = useRef(false);

      useEffect(() => {
        if (startedRef.current) return;
        startedRef.current = true;
        const durationMs = 1000;
        const startTs = performance.now();
        const tick = (ts) => {
          const progress = Math.min(1, (ts - startTs) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCurrent(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }, [target]);

      return (
        <div className="flex flex-col items-center md:items-start group">
          <div className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight transition-transform duration-300 group-hover:-translate-y-0.5">
            {current}
            {suffix}
          </div>
          <div className="text-sm md:text-base text-slate-600 mt-1">{label}</div>
        </div>
      );
    };

    const AnimatedReveal = ({ children, delay = 0 }) => {
      const ref = useRef(null);
      const [visible, setVisible] = useState(false);
      useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                setVisible(true);
                observer.disconnect();
              }
            });
          },
          { threshold: 0.2 }
        );
        observer.observe(el);
        return () => observer.disconnect();
      }, []);
      return (
        <div
          ref={ref}
          style={{
            transition: `opacity 500ms ease ${delay}ms, transform 500ms ease ${delay}ms`,
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(8px)"
          }}
        >
          {children}
        </div>
      );
    };

    return (
      <div className={`relative min-h-[66vh] flex items-center bg-white dev-hero pt-2`}>
        <div className="px-6 max-w-6xl mx-auto w-full">
          {/* Layout change only: split content and stats side-by-side on md+ */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left: Badge, Title, Subtitle, Buttons */}
            <div className="md:col-span-7 text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
                <BadgeIcon size={16} style={{ color: badge.iconColor }} />
                <span className="text-sm font-medium" style={{ color: badge.iconColor }}>
                  {badge.text}
                </span>
              </div>

              <AnimatedReveal>
                <h1 className={`text-6xl md:text-7xl font-light mb-4 bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent`}>
                  {title}
                </h1>
              </AnimatedReveal>
              

              <AnimatedReveal delay={100}>
                <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-3xl md:mx-0 mx-auto">
                  {subtitle}
                </p>
              </AnimatedReveal>

              <AnimatedReveal delay={200}>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    className="group px-8 py-4 text-white rounded-2xl font-medium text-lg transition-colors transition-transform duration-200 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
                    style={{ backgroundColor: "#226b6d" }}
                    onClick={primaryButton.onClick}
                  >
                    <span className="flex items-center gap-2">
                      {primaryButton.text}
                      <PrimaryIcon size={20} className="group-hover:translate-x-1 transition-transform" />
                    </span>
                  </button>
                </div>
              </AnimatedReveal>
            </div>

            {/* Right: Simple stats row (no cards) with subtle animations */}
            <div className="md:col-span-5">
              <div className="grid grid-cols-2 gap-y-8 gap-x-6 md:gap-x-10">
                {stats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 md:gap-5">
                      <div className="relative w-12 h-12 rounded-full bg-white shadow-sm border border-slate-200 flex items-center justify-center shrink-0">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-teal-200 opacity-30 animate-ping"></span>
                        <StatIcon size={22} style={{ color: "#226b6d" }} />
                      </div>
                      <div className="flex flex-col items-center md:items-start">
                        <div className="text-5xl md:text-6xl font-bold text-slate-900 tracking-tight transition-transform duration-300">
                          {stat.value}
                        </div>
                        <div className="text-base md:text-lg text-slate-600 mt-1">
                          {stat.label}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ClientsLogo1;
