import React, { useState, useEffect } from 'react';
import mainLogo from '../../images/shadow-logo-black.png';
import brand1 from '../../images/client/webdesign/vital.jpg';
import brand2 from '../../images/client/webdesign/sara.jpg';
import brand3 from '../../images/client/webdesign/ssr.jpg';
import brand4 from '../../images/client/webdesign/yocarz.jpg';
import brand5 from '../../images/client/webdesign/aparna.jpg';
import brand6 from '../../images/client/webdesign/santosh.jpg';
import brand7 from '../../images/client/webdesign/dentalkraft.jpg';
import brand8 from '../../images/client/webdesign/4qt.jpg';
import brand9 from '../../images/client/webdesign/nail_rituals.jpg';
import brand10 from '../../images/client/webdesign/vedam.jpg';
import brand11 from '../../images/client/webdesign/engrever.jpg';
import brand12 from '../../images/client/webdesign/av.jpg';
import brand13 from '../../images/client/webdesign/roadload.jpg';
import brand14 from '../../images/client/webdesign/david.jpg';
import brand15 from '../../images/client/webdesign/greenvent.jpg';
import { 
  Menu, 
  X, 
  ChevronDown, 
  Building2, 
  Award, 
  Star, 
  Users, 
  Heart, 
  Briefcase, 
  Handshake, 
  BookOpen,
  Shield,
  Zap,
  Clock
} from 'lucide-react';

const Header3 = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [currentLogoIndex, setCurrentLogoIndex] = useState(0);
  const [isProductsDropdownOpen, setIsProductsDropdownOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [sidebarProductsOpen, setSidebarProductsOpen] = useState(false);
  const [sidebarCompanyOpen, setSidebarCompanyOpen] = useState(false);
  const [isBrandFading, setIsBrandFading] = useState(false);

  // Client logos from website development page
  const brandLogos = [
    { src: brand1, alt: 'Vital' },
    { src: brand2, alt: 'Sara' },
    { src: brand3, alt: 'SSR' },
    { src: brand4, alt: 'Yocarz' },
    { src: brand5, alt: 'Aparna' },
    { src: brand6, alt: 'Santosh' },
    { src: brand7, alt: 'Dental Kraft' },
    { src: brand8, alt: '4QT' },
    { src: brand9, alt: 'Nail Rituals' },
    { src: brand10, alt: 'Vedam' },
    { src: brand11, alt: 'Engrever' },
    { src: brand12, alt: 'AV' },
    { src: brand13, alt: 'Roadload' },
    { src: brand14, alt: 'David' },
    { src: brand15, alt: 'Greenvent' }
  ];

  // Auto-rotate brand logos with fade-out then fade-in
  useEffect(() => {
    const intervalId = setInterval(() => {
      setIsBrandFading(true);
      const timeoutId = setTimeout(() => {
        setCurrentLogoIndex((prev) => (prev + 1) % brandLogos.length);
        setIsBrandFading(false);
      }, 350);
      return () => clearTimeout(timeoutId);
    }, 2400);
    return () => clearInterval(intervalId);
  }, [brandLogos.length]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
    if (isSidebarOpen) {
      setSidebarProductsOpen(false);
      setSidebarCompanyOpen(false);
    }
  };

  const companyLinks = [
    { icon: Building2, text: 'About Us', to: '/about-us', color: 'text-blue-500' },
    { icon: Award, text: 'Awards', to: '/awards', color: 'text-amber-500' },
    { icon: Star, text: 'Achievements', to: '/achievements', color: 'text-emerald-500' },
    { icon: Users, text: 'Client Reviews', to: '/testimonial', color: 'text-purple-500' },
    { icon: Heart, text: 'CSR at Shadow', to: '/csr-at-shadow', color: 'text-rose-500' },
    { icon: Briefcase, text: 'Clientele', to: '/clientele', color: 'text-indigo-500' },
    { icon: Handshake, text: 'Partnership Program', to: '/digital-marketing-partnership-program', color: 'text-cyan-500' },
    { icon: BookOpen, text: 'Blog', to: '/blog', color: 'text-fuchsia-500' }
  ];


  const products = [
    {
      name: 'FLMS',
      description: 'Fleet Logistics Management Suite',
      icon: Zap,
      color: 'text-blue-500',
      to: '/lms'
    },
    {
      name: 'TMS Pro',
      description: 'Transportation Management System',
      icon: Shield,
      color: 'text-green-500',
      to: '/custom-software-development'
    },
    {
      name: 'Analytics Hub',
      description: 'Real-time Data Analytics Platform',
      icon: Clock,
      color: 'text-purple-500',
      to: '/cloud-data-governance-and-catalog'
    }
  ];

  return (
    <div className="w-full bg-white" style={{ zIndex: 2147480000, position: 'relative', overflow: 'visible' }}>
      {/* Main Header */}
      <header className="sticky top-0 w-screen bg-gradient-to-r from-white via-gray-50 to-white shadow-md" style={{ zIndex: 2147480000, overflow: 'visible', position: 'sticky' }}>
        <div className="max-w-screen-2xl mx-auto px-[26px] sm:px-[34px] md:px-[42px] lg:px-[58px] xl:px-[74px] 2xl:px-[90px]">
          <div className="flex items-center justify-between h-20">
            {/* Logo Section */}
            <div className="flex-shrink-0">
              <a href="/" className="flex items-center cursor-pointer group no-underline">
                <div className="relative flex items-center justify-center w-28 h-28 md:w-32 md:h-32 lg:w-28 lg:h-28 xl:w-28 xl:h-28 rounded-2xl bg-white">
                  <img 
                    src={mainLogo} 
                    alt="Shadow Logo" 
                    className="w-24 h-24 md:w-28 md:h-28 lg:w-24 lg:h-24 xl:w-24 xl:h-24 object-contain"
                  />
                </div>
                <div className="ml-2 hidden sm:flex lg:hidden xl:flex flex-col leading-tight max-w-[80px] md:max-w-[90px] xl:max-w-[70px] whitespace-normal break-words">
                  <span className="text-[9px] xl:text-[8px] text-gray-700">Serving the Nation</span>
                  <span className="text-[9px] xl:text-[8px] text-gray-700">since 2008</span>
                  <span className="text-[8px] xl:text-[7px] text-green-600">1500+ Satisfied Customers</span>
                </div>
                
                {/* Single brand logo right to Shadow */}
                <div className="hidden sm:flex items-center ml-2 lg:ml-0 xl:ml-1">
                  <div className="relative w-36 h-14 md:w-44 md:h-18 lg:w-40 lg:h-14 xl:w-40 xl:h-14 2xl:w-52 2xl:h-22 bg-white rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      key={currentLogoIndex}
                      src={brandLogos[currentLogoIndex].src}
                      alt={brandLogos[currentLogoIndex].alt}
                      className={`h-12 w-32 md:h-14 md:w-40 lg:h-14 lg:w-36 xl:h-14 xl:w-40 2xl:h-18 2xl:w-48 object-contain transition-opacity duration-300 ${isBrandFading ? 'opacity-0' : 'opacity-100'}`}
                    />
                  </div>
                </div>
              </a>
            </div>

            {/* Desktop Navigation (>= lg ~1024px) */}
            <div className="hidden lg:flex items-center lg:space-x-1 xl:space-x-3 2xl:space-x-6" style={{ position: 'relative', zIndex: 2147482000, overflow: 'visible' }}>
              <nav className="flex items-center lg:space-x-1 xl:space-x-2 2xl:space-x-3" style={{ position: 'relative', zIndex: 2147482000, overflow: 'visible' }}>
                <a href="/" className="no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none">
                  Home
                  <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
                <a href="/services" className="no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none">
                  Services
                  <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
                
                {/* Products Dropdown - Fixed styling to match other nav items */}
                <div className="relative">
                  <button
                    className="appearance-none no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none flex items-center"
                    onMouseEnter={() => setIsProductsDropdownOpen(true)}
                    onMouseLeave={() => setIsProductsDropdownOpen(false)}
                  >
                    Our Products
                    <ChevronDown className={`ml-2 w-4 h-4 transition-all duration-300 ${isProductsDropdownOpen ? 'rotate-180' : ''}`} />
                    <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                  </button>
                  
                  {/* Invisible bridge to prevent hover gap */}
                  {isProductsDropdownOpen && (
                    <div 
                      className="absolute top-full left-0 w-full h-1 bg-transparent"
                      onMouseEnter={() => setIsProductsDropdownOpen(true)}
                      onMouseLeave={() => setIsProductsDropdownOpen(false)}
                    />
                  )}
                  
                  {/* Improved dropdown with better design and animations */}
                  {isProductsDropdownOpen && (
                    <div 
                      className="absolute top-full left-0 mt-1 w-[32rem] bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 origin-top-left transform"
                      onMouseEnter={() => setIsProductsDropdownOpen(true)}
                      onMouseLeave={() => setIsProductsDropdownOpen(false)}
                      style={{ 
                        zIndex: 2147481000,
                        animation: 'slideDown 0.28s ease-out',
                        boxShadow: '0 24px 40px -12px rgba(2, 6, 23, 0.18)'
                      }}
                    >
                      <div className="px-5 pt-4 pb-3 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-900">Our Products</h3>
                        <p className="text-xs text-gray-500 mt-1">Comprehensive solutions for your business</p>
                      </div>
                      <div className="p-2 grid grid-cols-2 gap-1">
                        {products.map((product, index) => {
                          const Icon = product.icon;
                          return (
                            <a 
                              key={index} 
                              href={product.to || "/"} 
                              className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
                            >
                              <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center ring-1 ring-gray-100">
                                  <Icon className={`w-5 h-5 ${product.color}`} />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-sm text-gray-900">{product.name}</div>
                                <div className="text-xs text-gray-500 mt-0.5 leading-tight line-clamp-2">{product.description}</div>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                      <div className="px-5 py-3 border-t border-gray-100">
                        <a href="/contact-us" className="inline-flex items-center text-xs font-medium text-blue-600 hover:text-blue-700">Get a tailored demo</a>
                      </div>
                    </div>
                  )}
                </div>

                <a href="/case-study" className="no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none">
                  Case Study
                  <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
                
                {/* Company Dropdown - Fixed styling to match other nav items */}
                <div className="relative">
                  <button
                    className="appearance-none no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none flex items-center"
                    onMouseEnter={() => setIsCompanyDropdownOpen(true)}
                    onMouseLeave={() => setIsCompanyDropdownOpen(false)}
                  >
                    Company
                    <ChevronDown className={`ml-2 w-4 h-4 transition-all duration-300 ${isCompanyDropdownOpen ? 'rotate-180' : ''}`} />
                    <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                  </button>
                  
                  {/* Invisible bridge to prevent hover gap */}
                  {isCompanyDropdownOpen && (
                    <div 
                      className="absolute top-full left-0 w-full h-1 bg-transparent"
                      onMouseEnter={() => setIsCompanyDropdownOpen(true)}
                      onMouseLeave={() => setIsCompanyDropdownOpen(false)}
                    />
                  )}
                  
                  {/* Improved company dropdown - unified with Products style */}
                  {isCompanyDropdownOpen && (
                    <div 
                      className="absolute top-full left-0 mt-1 w-[32rem] bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 origin-top-left transform"
                      onMouseEnter={() => setIsCompanyDropdownOpen(true)}
                      onMouseLeave={() => setIsCompanyDropdownOpen(false)}
                      style={{ 
                        zIndex: 2147481000,
                        animation: 'slideDown 0.28s ease-out',
                        boxShadow: '0 24px 40px -12px rgba(2, 6, 23, 0.18)'
                      }}
                    >
                      <div className="px-5 pt-4 pb-3 border-b border-gray-100">
                        <h3 className="text-sm font-semibold text-gray-900">About Shadow</h3>
                        <p className="text-xs text-gray-500 mt-1">Learn more about our company and values</p>
                      </div>
                      <div className="p-2 grid grid-cols-2 gap-1">
                        {companyLinks.map((item, index) => {
                          const Icon = item.icon;
                          return (
                            <a 
                              key={index} 
                              href={item.to} 
                              className="flex items-start gap-3 px-3 py-3 rounded-xl hover:bg-gray-50 transition-all duration-200"
                            >
                              <div className="flex-shrink-0">
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center ring-1 ring-gray-100">
                                  <Icon className={`w-5 h-5 ${item.color}`} />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-semibold text-sm text-gray-900">{item.text}</div>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                      <div className="px-5 py-3 border-t border-gray-100">
                        <a href="/contact-us" className="inline-flex items-center text-xs font-medium text-blue-600 hover:text-blue-700">Talk to our team</a>
                      </div>
                    </div>
                  )}
                </div>

                <a href="/contact-us" className="no-underline bg-transparent border-0 shadow-none ring-0 focus:ring-0 focus-visible:ring-0 text-gray-900 text-xs xl:text-sm font-medium hover:text-black transition-colors duration-200 relative group py-1 px-1.5 xl:px-2 rounded-full hover:bg-gray-100 focus:outline-none">
                  Contact us
                  <span className="pointer-events-none absolute -bottom-1 left-3 right-3 h-0.5 bg-black origin-left transform scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
                </a>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center lg:space-x-2 xl:space-x-3 2xl:space-x-6">
              {/* CTA Button */}
              <button className="hidden xl:flex items-center text-white px-3 py-2 2xl:px-5 2xl:py-3 rounded-full font-semibold text-sm 2xl:text-base transition-colors duration-200 group shadow-md focus:outline-none focus:ring-4"
                style={{ backgroundColor: '#226b6d' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1b5557')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#226b6d')}
                onFocus={e => (e.currentTarget.style.boxShadow = '0 0 0 4px #e6f4f6')}
                onBlur={e => (e.currentTarget.style.boxShadow = '')}
              >
                Get Started
                <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
              
              {/* Hamburger Menu */}
              <button
                onClick={toggleSidebar}
                className="lg:hidden p-3 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-all duration-300 group"
              >
                <Menu className="w-6 h-6 text-black group-hover:scale-110 transition-transform duration-300" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Overlay - Fixed opacity issue */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={toggleSidebar}
        />
      )}

      {/* Enhanced Sidebar - Black & White theme */}
      <div
        className={`fixed right-0 top-0 h-full w-80 bg-white text-black shadow-2xl transform transition-all duration-400 z-50 lg:hidden overflow-hidden flex flex-col ${
          isSidebarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-6 bg-white border-b border-gray-200">
          <div className="flex items-center">
            <img 
              src={mainLogo} 
              alt="Shadow Logo" 
              className="w-14 h-14 object-contain"
            />
            
          </div>
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-xl hover:bg-gray-100 transition-all duration-200 group"
          >
            <X className="w-5 h-5 text-black group-hover:rotate-90 transition-transform duration-300" />
          </button>
        </div>
        
        {/* Navigation Area */}
        <nav className="p-4 space-y-2 bg-white flex-1 overflow-y-auto">
          <div className="px-2 py-1 text-[11px] font-semibold tracking-wide uppercase text-gray-500">Navigate</div>
          <a href="/" className="block py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200">
            Home
          </a>
          <a href="/services" className="block py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200">
            Services
          </a>
          
          {/* Products Dropdown */}
          <div>
            <button
              onClick={() => setSidebarProductsOpen(!sidebarProductsOpen)}
              className="flex items-center justify-between w-full py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200"
            >
              Our Products
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${sidebarProductsOpen ? 'rotate-180' : ''}`} />
            </button>
            {sidebarProductsOpen && (
              <div className="ml-2 mt-2 space-y-1">
                {products.map((product, index) => {
                  const Icon = product.icon;
                  return (
                    <a key={index} href={product.to || "/"} className="flex items-center py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200">
                      <Icon className={`w-4 h-4 mr-2 ${product.color}`} />
                      <div>
                        <div className="text-sm font-medium text-black">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.description}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          
          <a href="/case-study" className="block py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200">
            Case Study
          </a>
          
          {/* Company Dropdown */}
          <div>
            <button
              onClick={() => setSidebarCompanyOpen(!sidebarCompanyOpen)}
              className="flex items-center justify-between w-full py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200"
            >
              Company
              <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${sidebarCompanyOpen ? 'rotate-180' : ''}`} />
            </button>
            {sidebarCompanyOpen && (
              <div className="ml-2 mt-2 space-y-1">
                {companyLinks.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a key={index} href={item.to} className="flex items-center py-2 px-3 text-gray-800 hover:bg-gray-100 rounded-lg transition-all duration-200">
                      <Icon className={`w-4 h-4 mr-2 ${item.color} flex-shrink-0`} />
                      <span className="text-sm text-black">{item.text}</span>
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          
          <a href="/contact-us" className="block py-3 px-4 text-black font-semibold bg-gray-100 hover:bg-gray-200 rounded-xl transition-all duration-200">
            Contact us
          </a>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 bg-white border-t border-gray-200 mt-auto">
          <button className="w-full text-white py-3.5 px-6 rounded-xl font-semibold transition-all duration-300 shadow-lg focus:outline-none"
            style={{ backgroundColor: '#226b6d' }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#1b5557')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#226b6d')}
          >
            Get Started
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default Header3;