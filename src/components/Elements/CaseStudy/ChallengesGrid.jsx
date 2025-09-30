import React from 'react';
import { Shield, TrendingUp, Users, Cog, Globe, Lock, Activity, Layers } from 'lucide-react';

const ChallengesGrid = ({ title = 'Challenges & Solutions', description, items }) => {
  const iconSet = [Shield, TrendingUp, Users, Cog, Globe, Lock, Activity, Layers];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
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

        <div className="grid lg:grid-cols-2 gap-8">
          {items?.map((item, index) => (
            <div key={index} className="group h-full">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 h-full min-h-[200px]">
                <div className="flex items-start gap-6 h-full">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-600 to-slate-600 rounded-xl flex items-center justify-center text-white">
                      {(() => {
                        const Icon = item.icon || iconSet[index % iconSet.length];
                        return <Icon className="w-6 h-6" />;
                      })()}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 flex-1">
                    <h3 className="text-xl font-semibold text-slate-900">{item.heading}</h3>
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengesGrid;


