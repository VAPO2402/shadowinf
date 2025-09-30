import React, { useState, useEffect } from "react";
import Header3 from "./../Common/Header3";
import AboutNumber from "./../Elements/Home/AboutNumber";
import AboutNumber1 from "./../Elements/Home/AboutNumber1";
import AboutNumber2 from "./../Elements/Home/AboutNumber2";
import Services from "./../Elements/Home/Services";
import Industry from "./../Elements/Home/Industry";
import ProjectDiscuss from "./../Elements/Home/ProjectDiscuss";
import Customers from "./../Elements/Home/Customers";
import WebBanner from "./../Elements/Home/WebBanner";
import Awards from "./../Elements/Home/Awards";
import Testimonials from "./../Elements/Home/Testimonials";
import Awards1 from "./../Elements/Home/Awards1";
import Servicevideo from "./../Elements/Home/Servicevideo";
import CommenEnquiry from "./../Elements/CommenEnquiry";
import Footer2 from "./../Common/Footer2";
import { Helmet } from "react-helmet";
import { 
  Zap, 
  Shield, 
  TrendingUp, 
  Users, 
  Award, 
  Star,
  ArrowRight,
  Play,
  CheckCircle,
  Globe,
  Code,
  Smartphone,
  Database,
  Cloud,
  Lock
} from 'lucide-react';

const HomeDemo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    const interval = setInterval(() => {
      setActiveSection((prev) => (prev + 1) % 4);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const demoFeatures = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with modern technologies",
      color: "text-blue-500"
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security and 99.9% uptime",
      color: "text-green-500"
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Grow with your business needs seamlessly",
      color: "text-purple-500"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Certified professionals with years of experience",
      color: "text-orange-500"
    }
  ];

  const techStack = [
    { name: "React.js", icon: Code, color: "bg-blue-100 text-blue-600" },
    { name: "Node.js", icon: Code, color: "bg-green-100 text-green-600" },
    { name: "Python", icon: Code, color: "bg-yellow-100 text-yellow-600" },
    { name: "AWS", icon: Cloud, color: "bg-orange-100 text-orange-600" },
    { name: "MongoDB", icon: Database, color: "bg-emerald-100 text-emerald-600" },
    { name: "Docker", icon: Code, color: "bg-blue-100 text-blue-600" }
  ];

  return (
    <>
      <Helmet>
        <title>Home Demo - Shadow Infosystem | Interactive Showcase</title>
        <meta
          name="description"
          content="Experience our interactive home demo showcasing Shadow Infosystem's cutting-edge IT solutions, modern design, and innovative technology stack."
        />
        <meta name="keywords" content="Home Demo, IT Solutions Demo, Shadow Infosystem Demo" />
        <link rel="canonical" href="https://www.shadowinfosystem.com/home-demo" />
      </Helmet>
      
      <Header3 />
      
      <div className="page-content">
        {/* Demo Banner Section */}
        <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center">
              <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                  <Star className="w-4 h-4 mr-2" />
                  Interactive Demo Version
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                  Welcome to Our
                  <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    Interactive Demo
                  </span>
                </h1>
                <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Experience the future of web development with our cutting-edge technologies, 
                  modern design patterns, and seamless user interactions.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                    Start Exploring
                    <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button className="group bg-white text-gray-700 px-8 py-4 rounded-full font-semibold text-lg border-2 border-gray-200 hover:border-blue-300 transition-all duration-300 flex items-center">
                    <Play className="w-5 h-5 mr-2" />
                    Watch Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating Elements */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-bounce"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-bounce" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-green-200 rounded-full opacity-20 animate-bounce" style={{animationDelay: '2s'}}></div>
        </section>

        {/* Interactive Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Why Choose Our Demo?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Experience the difference with our interactive features and modern design approach
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {demoFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className={`group p-6 rounded-2xl border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-2 ${
                      activeSection === index ? 'ring-2 ring-blue-300 bg-blue-50' : 'bg-white'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-8 h-8 ${feature.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Built with Modern Tech Stack
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Our demo showcases the latest technologies and frameworks for optimal performance
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {techStack.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div 
                    key={index}
                    className="group text-center p-4 rounded-xl hover:bg-white hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                  >
                    <div className={`w-16 h-16 rounded-xl ${tech.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Stats Section */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Demo Performance Metrics
              </h2>
              <p className="text-xl opacity-90 max-w-2xl mx-auto">
                Real-time statistics showing the power of our optimized solutions
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">99.9%</div>
                <div className="text-blue-100">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">&lt;100ms</div>
                <div className="text-blue-100">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">1000+</div>
                <div className="text-blue-100">Happy Clients</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">24/7</div>
                <div className="text-blue-100">Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Original Home Components */}
        <WebBanner />
        <AboutNumber />
        <AboutNumber1 />
        <AboutNumber2 />
        <Services />
        <Industry />
        <Customers />
        <Awards />
        <Testimonials />
        <Awards1 />
        <Servicevideo />
        <CommenEnquiry />
      </div>
      
      <Footer2 />
      
      <style jsx>{`
        .bg-grid-pattern {
          background-image: 
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px);
          background-size: 20px 20px;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};

export default HomeDemo;
