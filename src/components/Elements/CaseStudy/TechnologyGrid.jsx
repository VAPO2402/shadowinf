import React from 'react';

const TechnologyGrid = ({ title = 'Technology Stack', description, items = [] }) => {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-600 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-slate-600 rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-slate-900 via-teal-600 to-slate-700 bg-clip-text text-transparent mb-20 pb-2 tracking-tight leading-tight">
            {title}
          </h2>
          {description && (
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">{description}</p>
          )}
        </div>

        {/* Full-width responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {items.map((tech, index) => (
            <div key={index} className="w-full">
              <div className="group relative h-full">
                {/* Hover background glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-slate-400/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-all duration-500 transform scale-110"></div>
                
                {/* Main card */}
                <div className="relative bg-white/70 backdrop-blur-sm rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 group-hover:border-teal-200/50 group-hover:-translate-y-2 group-hover:scale-[1.02] h-full flex flex-col">
                  {/* Icon container with animated gradient */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 via-teal-600 to-slate-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-500 group-hover:rotate-3">
                      {/* Inner icon */}
                      <div className="w-8 h-8 bg-white/90 rounded-xl flex items-center justify-center">
                        <div className="w-5 h-5 bg-gradient-to-br from-teal-600 to-slate-700 rounded-md"></div>
                      </div>
                    </div>
                    {/* Floating elements */}
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-400 rounded-full opacity-60 group-hover:scale-125 transition-transform duration-300"></div>
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-slate-400 rounded-full opacity-40 group-hover:scale-110 transition-transform duration-300 delay-100"></div>
                  </div>
                  
                  {/* Text content - flex-grow to push category to bottom */}
                  <div className="text-center flex-grow flex flex-col justify-between">
                    <h3 className="font-bold text-base text-slate-900 mb-3 leading-tight break-words hyphens-auto">
                      {tech.name}
                    </h3>
                  </div>
                  
                  {/* Decorative corner */}
                  <div className="absolute top-3 right-3 w-6 h-6 border-2 border-teal-200/30 rounded-tr-2xl rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom decoration */}
        <div className="mt-20 flex justify-center">
          <div className="flex space-x-2">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 h-2 rounded-full bg-gradient-to-r from-teal-400 to-slate-400 animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologyGrid;


