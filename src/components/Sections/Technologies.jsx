import React from "react";

const Technologies = ({
  title,
  subtitle,
  technologies,
  techBrandColors,
  className = "",
  backgroundColor = "bg-slate-50",
  defaultColor = '#226b6d'
}) => {
  const hexToRgba = (hex, alpha = 0.08) => {
    const clean = hex.replace('#', '');
    const bigint = parseInt(clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <section className={`technologies-section ${backgroundColor} py-4 ${className}`}>
      <div className="responsive-container">
        <div className="text-center mb-4">
          <h2 className="content-title font-light text-4xl md:text-5xl">{title}</h2>
          <p className="content-description text-slate-600">{subtitle}</p>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, index) => {
            const base = techBrandColors[tech] || defaultColor;
            const ring = hexToRgba(base, 0.5);
            const innerGlow = `inset 0 0 0 2px ${ring}`;
            const glowUnder = hexToRgba(base, 0.26);
            return (
              <div key={index} className="relative group">
                <div
                  className="tech-item relative bg-white text-center transition-all cursor-pointer border hover:-translate-y-0.5"
                  style={{ borderColor: hexToRgba(base, 0.18), boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}
                >
                  <div
                    className="absolute inset-0 rounded-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ boxShadow: innerGlow }}
                  />
                  <div className="relative flex items-center justify-center gap-2" style={{ filter: 'saturate(1.1)' }}>
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: base }} />
                    <span className="relative inline-block">
                      <span className="relative z-10 text-sm font-semibold text-[#0f172a] transition-all group-hover:text-slate-900 group-hover:-translate-y-0.5">{tech}</span>
                      <span
                        className="absolute left-1/2 -translate-x-1/2 top-[70%] w-3/5 h-1.5 rounded-full blur-[6px] opacity-0 group-hover:opacity-100 transition-opacity"
                        style={{ background: glowUnder }}
                      />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Technologies;
