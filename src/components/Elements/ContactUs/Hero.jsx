import React from 'react';

const ContactHero = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-20 pb-16">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-teal-50 opacity-60"></div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white border border-slate-200 mb-8">
            <span className="text-sm font-medium" style={{ color: '#226b6d' }}>
              Get in Touch
            </span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent leading-tight">
            Let's Build Something
            <br />
            Amazing Together
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your digital presence? Our team of experts is here to help you 
            achieve your goals with innovative IT solutions tailored to your needs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactHero;


