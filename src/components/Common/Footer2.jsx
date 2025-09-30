import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Switcher from "../Elements/Switcher";
import { MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import flagIN from "./../../images/flag-50.png";
import flagUS from "./../../images/usa-50.png";
import flagCA from "./../../images/canada-1.png";

var bnr = require("./../../images/background/14803753_Vector_2677-1-scaled.jpg");

const Footer2 = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const currentYear = new Date().getFullYear();

    return (
      <>
      <footer className="modern-footer">
        {/* Main Footer Content */}
        <div className="footer-main">
            <div className="container">
            {/* Office Locations Section */}
            <div className={`footer-offices ${isVisible ? 'fade-in' : ''}`}>
              <div className="office-grid">
                {/* India Office */}
                <div className="office-card">
                  <div className="office-header">
                    <div className="flag-container">
                      <img
                        src="https://flagcdn.com/in.svg"
                        className="country-flag"
                        alt="India"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = flagIN; }}
                      />
                    </div>
                    <h3>India Office</h3>
                  </div>
                  <div className="office-details">
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <MapPin size={16} />
                      </div>
                      <a 
                        href="https://maps.app.goo.gl/FyznSkDMjUiupHcP7" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="contact-link"
                        style={{ cursor: 'pointer' }}
                      >
                        Electronic City, G-90, Sector-63, Noida-201301 (Delhi / NCR)
                      </a>
                    </div>
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <Phone size={16} />
                      </div>
                      <a href="tel:+91-8800384880" className="contact-link">
                          (+91)-8800384880
                        </a>
                    </div>
                  </div>
                </div>

                {/* USA Office */}
                <div className="office-card">
                  <div className="office-header">
                    <div className="flag-container">
                      <img
                        src="https://flagcdn.com/us.svg"
                        className="country-flag"
                        alt="USA"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = flagUS; }}
                      />
                    </div>
                    <h3>USA Office</h3>
                  </div>
                  <div className="office-details">
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <MapPin size={16} />
                      </div>
                      <a 
                        href="https://www.google.com/maps/search/10104+Des+Moines+ST,+Parker+CO+80134" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="contact-link"
                        style={{ cursor: 'pointer' }}
                      >
                        10104 Des Moines ST, Parker CO 80134
                      </a>
                    </div>
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <Phone size={16} />
                      </div>
                      <a href="tel:+1-720-384-8706" className="contact-link">
                          (+1)-720-384-8706
                        </a>
                    </div>
                  </div>
                </div>

                {/* Canada Office */}
                <div className="office-card">
                  <div className="office-header">
                    <div className="flag-container">
                      <img
                        src="https://flagcdn.com/ca.svg"
                        className="country-flag"
                        alt="Canada"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = flagCA; }}
                      />
                    </div>
                    <h3>Canada Office</h3>
                  </div>
                  <div className="office-details">
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <MapPin size={16} />
                      </div>
                      <a 
                        href="https://www.google.com/maps/search/11927+85+ST+Edmonton+Alberta+Canada+T5H+3G2" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="contact-link"
                        style={{ cursor: 'pointer' }}
                      >
                        11927 85 ST Edmonton Alberta Canada (T5H 3G2)
                      </a>
                    </div>
                    <div className="office-row">
                      <div className="icon-wrapper">
                        <Mail size={16} />
                      </div>
                      <a href="mailto:sales@shadowinfosystem.com" className="contact-link">
                          sales@shadowinfosystem.com
                        </a>
                    </div>
                  </div>
                  </div>
                </div>
              </div>

            {/* Social Media Section */}
            <div className={`footer-social ${isVisible ? 'slide-up' : ''}`}>
              <div className="social-container">
                <h3>Follow Us</h3>
                <div className="social-icons">
                  <a
                    href="https://www.facebook.com/shadowinfosystemlimited"
                    className="social-icon facebook"
                            target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                  <a
                    href="https://www.instagram.com/shadowinfosystem/"
                    className="social-icon instagram"
                            target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                  >
                    <Instagram size={18} />
                  </a>
                  <a
                    href="https://www.linkedin.com/company/shadow-infosystem/"
                    className="social-icon linkedin"
                            target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a
                    href="https://twitter.com/shadowinfosyste"
                    className="social-icon x"
                            target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M18.244 2H21.5l-7.59 8.674L23 22h-6.406l-5.01-6.09L5.77 22H2.5l8.115-9.28L2 2h6.594l4.53 5.664L18.244 2Zm-1.12 18.286h1.74L7.954 3.63H6.11l11.014 16.656Z" fill="currentColor"/>
                    </svg>
                  </a>
                  <a
                    href="https://www.youtube.com/@Shadowinfosystem"
                    className="social-icon youtube"
                            target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                  >
                    <Youtube size={18} />
                  </a>
                    </div>
                  </div>
                </div>

            {/* Navigation Links */}
            <div className={`footer-nav ${isVisible ? 'fade-in-delayed' : ''}`}>
              <div className="nav-links">
                <NavLink to="/csr-at-shadow" className="nav-link">CSR at SHADOW</NavLink>
                <NavLink to="/life-at-shadow" className="nav-link">Life at SHADOW</NavLink>
                <NavLink to="/contact-us" className="nav-link">NDA</NavLink>
                <NavLink to="/icc" className="nav-link">ICC Members</NavLink>
                <a href="https://blog.shadowinfosystem.com/" target="_blank" rel="noopener noreferrer" className="nav-link">Blog</a>
                <NavLink to="/engagement-models" className="nav-link">Engagement Models</NavLink>
                <NavLink to="/privacy-policy" className="nav-link">Privacy Policy</NavLink>
                <NavLink to="/terms-and-conditions" className="nav-link">Terms & Conditions</NavLink>
                <NavLink to="/terms-of-services" className="nav-link">Terms of Service-Digital Marketing</NavLink>
                <NavLink to="/career" className="nav-link">Career</NavLink>
                <NavLink to="/case-study" className="nav-link">Case Study</NavLink>
                <NavLink to="/contact-us" className="nav-link">Contact Us</NavLink>
                  </div>
                  </div>

            {/* Certification */}
            <div className={`footer-certification ${isVisible ? 'fade-in-delayed' : ''}`}>
              <p className="certification-text">
                    (An ISO 27001 : 2013 Certified Company)
                  </p>
                </div>
              </div>
            </div>

        {/* Copyright Section */}
        <div className="footer-copyright">
              <div className="container">
            <p className="copyright-text">
              © Copyright {currentYear} Shadow infosystem (P) Limited All Rights Reserved
            </p>
            </div>
          </div>

        <style jsx>{`
          .modern-footer {
            background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
            color: #fff;
            position: relative;
            overflow: hidden;
          }

          .modern-footer::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, transparent, #226b6d, #ffffff, #226b6d, transparent);
            opacity: 0.9;
          }

          .footer-main {
            padding: 2.25rem 0 1.25rem;
            position: relative;
          }

          .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1rem;
          }

          /* Office Locations */
          .footer-offices {
            margin-bottom: 1.75rem;
          }

          .office-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 1rem;
            margin-bottom: 1rem;
          }

          .office-card {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(34, 107, 109, 0.15);
            border-radius: 14px;
            padding: 1.1rem 1.1rem 1rem;
            transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease, border-color 200ms ease, background 200ms ease;
            backdrop-filter: blur(8px);
            position: relative;
            overflow: hidden;
            will-change: transform;
          }

          .office-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 2px;
            background: linear-gradient(90deg, #226b6d, #ffffff, #226b6d);
            opacity: 0;
            transition: opacity 200ms ease;
          }

          .office-card:hover::before { opacity: 1; }

          .office-card:hover {
            transform: translateY(-2px);
            border-color: rgba(34, 107, 109, 0.28);
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.22);
            background: rgba(255, 255, 255, 0.07);
          }

          .office-header {
            display: flex;
            align-items: center;
            gap: 0.6rem;
            margin-bottom: 0.9rem;
          }

          .flag-container {
            position: relative;
            width: 38px;
            height: 38px;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          }

          .country-flag { width: 100%; height: 100%; object-fit: cover; transition: transform 180ms ease; will-change: transform; }
          .office-card:hover .country-flag { transform: scale(1.045); }

          .office-header h3 {
            font-size: 1.25rem;
            font-weight: 600;
            color: #ffffff;
            margin: 0;
          }

          .office-details { display: flex; flex-direction: column; gap: 0.6rem; }

          .office-row { display: flex; align-items: flex-start; gap: 0.55rem; }

          .icon-wrapper {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 28px;
            height: 28px;
            background: rgba(34, 107, 109, 0.22);
            border-radius: 6px;
            flex-shrink: 0;
            color: #e6f4f6;
          }

          .office-row p, .contact-link {
            color: #ffffff;
            text-decoration: none;
            line-height: 1.45;
            margin: 0;
            font-size: 0.88rem;
            transition: color 200ms ease;
          }

          .contact-link:hover { 
            color: #3ecf8e; 
            text-decoration: underline;
          }

          /* Social Media */
          .footer-social { margin-bottom: 1.75rem; padding: 1.25rem 0; border-top: 1px solid rgba(255, 255, 255, 0.08); border-bottom: 1px solid rgba(255, 255, 255, 0.08); }

          .social-container { text-align: center; max-width: 520px; margin: 0 auto; }

          .footer-social h3 { font-size: 1.1rem; font-weight: 600; color: #ffffff; margin-bottom: 0.9rem; }

          .social-icons { display: flex; justify-content: center; gap: 0.6rem; flex-wrap: wrap; }

          .social-icon {
            display: flex; align-items: center; justify-content: center;
            width: 40px; height: 40px; border-radius: 10px;
            background: rgba(34, 107, 109, 0.18); border: 1px solid rgba(34, 107, 109, 0.25);
            color: #ffffff; text-decoration: none; transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms ease, border-color 180ms ease, background 180ms ease; position: relative; overflow: hidden; will-change: transform;
          }

          .social-icon::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent); transition: left 280ms ease; }
          .social-icon:hover::before { left: 100%; }

          .social-icon:hover { transform: translateY(-2px); background: rgba(34, 107, 109, 0.28); border-color: #ffffff; box-shadow: 0 8px 14px rgba(34, 107, 109, 0.25); }

          .social-icon.facebook:hover {
            background: #1877f2 !important;
            border-color: #1877f2 !important;
            color: #fff !important;
          }
          .social-icon.instagram:hover {
            background: radial-gradient(circle at 30% 110%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%) !important;
            border-color: #d6249f !important;
            color: #fff !important;
          }
          .social-icon.linkedin:hover {
            background: #0077b5 !important;
            border-color: #0077b5 !important;
            color: #fff !important;
          }
          .social-icon.x:hover {
            background: #000 !important;
            border-color: #000 !important;
            color: #fff !important;
          }
          .social-icon.youtube:hover {
            background: #ff0000 !important;
            border-color: #ff0000 !important;
            color: #fff !important;
          }

          /* Navigation Links */
          .footer-nav { margin-bottom: 1.2rem; }

          .nav-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.35rem 0.35rem; max-width: 1200px; margin: 0 auto; align-items: baseline; }

          .nav-link {
            display: inline-block;
            color: #eaf7f7;
            text-decoration: none;
            font-size: 1.08rem;
            font-weight: 600;
            padding: 0.2rem 0.12rem;
            position: relative;
            letter-spacing: 0.2px;
            line-height: 1.5;
            margin: 0 0.35rem;
          }

          /* Separator between links with equal gaps (absolute, doesn't affect width) */
          .nav-link + .nav-link { margin-left: 1.25rem; }
          .nav-link + .nav-link::before {
            content: '|';
            position: absolute;
            left: -0.72rem;
            top: 50%;
            transform: translateY(-50%);
            color: rgba(255,255,255,0.38);
            font-weight: 400;
            pointer-events: none;
          }

          .nav-link::after {
            content: '';
            position: absolute;
            left: 0;
            bottom: -4px;
            width: 100%;
            height: 2px;
            background: linear-gradient(90deg, #226b6d, #3ecf8e);
            transform: scaleX(0);
            transform-origin: left;
            transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
            opacity: 0.9;
            border-radius: 2px;
          }

          .nav-link:hover { color: #ffffff; }
          .nav-link:hover::after { transform: scaleX(1); }

          .nav-link:focus { outline: none; }
          .nav-link:focus-visible::after { transform: scaleX(1); }

          /* Certification */
          .footer-certification { text-align: center; margin-bottom: 1.2rem; }
          .certification-text { color: rgba(255,255,255,0.82); font-size: 0.86rem; font-style: italic; margin: 0; padding: 0.5rem 1rem; background: rgba(34,107,109,0.16); border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); display: inline-block; }

          /* Copyright */
          .footer-copyright { background: rgba(0,0,0,0.28); padding: 1.15rem 0; border-top: 1px solid rgba(255,255,255,0.1); position: relative; }
          .footer-copyright::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, #ffffff, transparent); }
          .copyright-text { text-align: center; color: rgba(255,255,255,0.94); font-size: 1.05rem; line-height: 1.6; margin: 0; font-weight: 600; letter-spacing: 0.15px; }

          /* Animations */
          .fade-in { animation: fadeIn 480ms cubic-bezier(0.22, 1, 0.36, 1) forwards; will-change: opacity, transform; }
          .slide-up { animation: slideUp 520ms cubic-bezier(0.22, 1, 0.36, 1) 60ms forwards; opacity: 0; transform: translateY(12px); will-change: opacity, transform; }
          .fade-in-delayed { animation: fadeIn 520ms cubic-bezier(0.22, 1, 0.36, 1) 90ms forwards; opacity: 0; will-change: opacity, transform; }

          @keyframes fadeIn { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes slideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

          @media (prefers-reduced-motion: reduce) {
            .fade-in, .slide-up, .fade-in-delayed { animation: none !important; opacity: 1 !important; transform: none !important; }
            .office-card, .social-icon, .country-flag, .nav-link { transition: none !important; }
          }

          /* Responsive */
          @media (max-width: 768px) {
            .container { padding: 0 0.75rem; }
            .footer-main { padding: 1.75rem 0 1rem; }
            .office-grid { grid-template-columns: 1fr; gap: 0.9rem; }
            .office-card { padding: 1rem; }
            .office-header h3 { font-size: 1rem; }
            .social-icons { gap: 0.5rem; }
            .social-icon { width: 36px; height: 36px; border-radius: 8px; }
            .nav-links { gap: 0.25rem 0.25rem; }
            .nav-link { font-size: 1rem; margin: 0 0.2rem; padding: 0.18rem 0.1rem; }
            .nav-link + .nav-link { margin-left: 1rem; }
            .nav-link + .nav-link::before { left: -0.6rem; }
            .footer-social h3 { font-size: 1rem; }
          }

          @media (max-width: 480px) {
            .office-card { padding: 0.9rem; }
            .office-header { flex-direction: column; text-align: center; gap: 0.5rem; }
            .flag-container { width: 32px; height: 32px; }
            .office-header h3 { font-size: 1.1rem; }
            .social-icon { width: 34px; height: 34px; }
            .nav-link { font-size: 0.98rem; margin: 0 0.16rem; padding: 0.16rem 0.08rem; }
            .nav-link + .nav-link { margin-left: 0.85rem; }
            .nav-link + .nav-link::before { left: -0.5rem; }
          }
        `}</style>
        </footer>

        <Switcher />
      </>
    );
};

export default Footer2;
