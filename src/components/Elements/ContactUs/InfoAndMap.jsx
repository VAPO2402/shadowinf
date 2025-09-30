import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const contactInfo = [
  { icon: MapPin, title: 'Visit Us', details: ['Shadow Infosystem', 'Noida, Uttar Pradesh', 'India'], badge: 'Office' },
  { icon: Phone, title: 'Call Us', details: ['+91 XXX XXX XXXX', '+91 XXX XXX XXXX'], badge: 'Phone' },
  { icon: Mail, title: 'Email Us', details: ['hello@shadowinfosystem.com', 'support@shadowinfosystem.com'], badge: 'Email' },
  { icon: Clock, title: 'Working Hours', details: ['Mon - Fri: 9:00 AM - 6:00 PM', 'Sat: 10:00 AM - 4:00 PM'], badge: 'Hours' }
];

const InfoAndMap = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Get in touch</h2>
        <p className="text-lg text-slate-600">Prefer to reach out directly? Here are all the ways you can connect with us.</p>
      </div>

      <div className="space-y-3 flex-grow overflow-auto">
        {contactInfo.map((info, index) => {
          const Icon = info.icon;
          return (
            <div
              key={index}
              className={`bg-white rounded-2xl ${['Email Us', 'Working Hours'].includes(info.title) ? 'p-5' : 'p-3'} border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: 'rgba(34, 107, 109, 0.1)' }}>
                    <Icon className="w-5 h-5" style={{ color: '#226b6d' }} />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-semibold text-slate-900">{info.title}</h3>
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-white border border-slate-200" style={{ color: '#226b6d' }}>
                      {info.badge}
                    </span>
                  </div>
                  <div className="space-y-0.5">
                    {info.details.map((detail, detailIndex) => (
                      <p key={detailIndex} className="text-sm leading-5 text-slate-600">{detail}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default InfoAndMap;


