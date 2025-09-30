import React from 'react';

const ContactCTA = () => {
  return (
    <div className="py-20 bg-gradient-to-r from-slate-50 to-teal-50">
      <div className="max-w-4xl mx-auto text-center px-6 lg:px-8">
        <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">
          Ready to Start Your Project?
        </h2>
        <p className="text-xl text-slate-600 mb-8">
          Join hundreds of satisfied clients who trust us with their digital transformation journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            className="px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            style={{ backgroundColor: '#226b6d' }}
            onMouseEnter={(e) => e.target.style.boxShadow = `0 20px 25px -5px rgba(34, 107, 109, 0.3)`}
            onMouseLeave={(e) => e.target.style.boxShadow = `0 10px 15px -3px rgba(0, 0, 0, 0.1)`}
          >
            Get Free Consultation
          </button>
          <button 
            className="px-8 py-4 rounded-xl font-semibold border-2 transition-all duration-300"
            style={{ color: '#226b6d', borderColor: '#226b6d' }}
            onMouseEnter={(e) => { e.target.style.backgroundColor = '#f0f9ff'; }}
            onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; }}
          >
            View Our Portfolio
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactCTA;


