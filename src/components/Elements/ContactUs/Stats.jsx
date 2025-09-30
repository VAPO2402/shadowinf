import React from 'react';
import { Users, MessageCircle, Globe, Clock } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Happy Clients',
    description: 'Long-term partnerships built on trust and results.'
  },
  {
    icon: MessageCircle,
    value: '1000+',
    label: 'Projects Completed',
    description: 'Delivered end-to-end across diverse industries and stacks.'
  },
  {
    icon: Globe,
    value: '15+',
    label: 'Countries Served',
    description: 'Global delivery with local context and compliance.'
  },
  {
    icon: Clock,
    value: '24/7',
    label: 'Support Available',
    description: 'Always-on assistance with defined SLAs and escalation.'
  },
];

const ContactStats = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
              >
                {/* subtle gradient accent */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

                <div className="p-6">
                  <div className="flex items-start justify-between mb-5">
                    <div className="inline-flex items-center justify-center rounded-xl w-12 h-12 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 text-emerald-700 group-hover:from-emerald-100 group-hover:to-teal-100 transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-extrabold tracking-tight text-slate-900">{stat.value}</div>
                      <div className="text-sm font-medium text-slate-600">{stat.label}</div>
                    </div>
                  </div>

                  <div className="text-sm leading-relaxed text-slate-600">
                    {stat.description}
                  </div>
                </div>

                {/* hover glow */}
                <div className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-emerald-400/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ContactStats;


