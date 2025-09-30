import React, { useState } from 'react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log('Form submitted:', formData);
  };

  if (isSubmitted) {
    return (
      <div className="bg-gradient-to-r from-teal-50 to-slate-50 rounded-2xl p-8 text-center">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 mx-auto mb-4" viewBox="0 0 24 24" fill="none" stroke="#226b6d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Thank You!</h3>
        <p className="text-slate-600">
          Your message has been sent successfully. We'll get back to you soon.
        </p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Send us a message</h2>
        <p className="text-lg text-slate-600">Fill out the form below and we'll get back to you within 24 hours.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 flex-grow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors" placeholder="Your full name" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
            <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors" placeholder="your@email.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors" placeholder="+91 XXX XXX XXXX" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Company</label>
            <input type="text" name="company" value={formData.company} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors" placeholder="Your company name" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Service of Interest</label>
          <select name="service" value={formData.service} onChange={handleInputChange} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors">
            <option value="">Select a service</option>
            <option value="web-development">Web Development</option>
            <option value="mobile-development">Mobile Development</option>
            <option value="digital-marketing">Digital Marketing</option>
            <option value="consulting">IT Consulting</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Message *</label>
          <textarea name="message" value={formData.message} onChange={handleInputChange} required rows="5" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-100 focus:border-teal-300 transition-colors resize-none" placeholder="Tell us about your project..."></textarea>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button type="submit" className="flex-1 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5" style={{ backgroundColor: '#226b6d' }} onMouseEnter={(e) => e.target.style.boxShadow = `0 20px 25px -5px rgba(34, 107, 109, 0.3)`} onMouseLeave={(e) => e.target.style.boxShadow = `0 10px 15px -3px rgba(0, 0, 0, 0.1)`}>Send Message</button>
          <button type="button" className="px-8 py-4 rounded-xl font-semibold border-2 transition-all duration-300" style={{ color: '#226b6d', borderColor: '#226b6d' }} onMouseEnter={(e) => { e.target.style.backgroundColor = '#f0f9ff'; }} onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; }}>Schedule Call</button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;


