import React from 'react';

const OverviewGrid = ({ title = 'Strategic Overview', description, items }) => {
  return (
    <section className="pt-12 pb-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">
            {title}
          </h2>
          {description && (
            <p
              className="text-xl text-slate-600 max-w-3xl mx-auto"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 3,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden'
              }}
            >
              {description}
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {items?.map((item, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 h-full">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-100 to-slate-100 rounded-2xl mb-6 text-teal-600 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">{item.heading}</h3>
                <p
                  className="text-slate-600 leading-relaxed"
                  style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OverviewGrid;


