import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import Header2 from "./../Common/Header3";
import Footer2 from "./../Common/Footer2";
import { 
  Globe, ShoppingCart, Settings, Code, Laptop, TestTube, Plug,
  Search, Share2, Target, PieChart, Linkedin, Youtube, MessageSquare, Smartphone,
  Shield, MapPin, Lock, User, UserCheck, Eye,
  Film, Cog, Database, Image, Cloud, CheckCircle, Network,
  Users, Car, Building, Home,
  Briefcase, Truck, BookOpen,
  MessageCircle, Bot,
  Server, HardDrive, CloudUpload, TrendingUp, ChevronRight,
  ArrowRight, ArrowUpRight, Trophy, BarChart3, Smile, Handshake, Clock, Zap, Timer,
  Layers, Apple, ShieldCheck, KeyRound, Bug, Braces, Wrench, Star, Rocket, Heart
} from 'lucide-react';
const ServicesPage = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('application');
  const categoryHeaderRef = useRef(null);
  const serviceCategoriesRef = useRef(null);

  // Function to handle category change and scroll to top
  const handleCategoryChange = (category) => {
    // If a filter is active (not 'all'), automatically switch to 'all' when changing categories
    if (activeFilter !== 'all') {
      setActiveFilter('all');
    }
    
    setActiveCategory(category);
    
    // Scroll to the top of the service categories section
    if (serviceCategoriesRef.current) {
      const element = serviceCategoriesRef.current;
      const elementPosition = element.getBoundingClientRect().top;

      // Measure sticky header height if present
      const headerEl = document.querySelector('.sticky-header');
      const headerHeight = headerEl ? headerEl.getBoundingClientRect().height : 0;

      // Desired extra offset
      const extraOffset = 50;

      const offsetPosition = elementPosition + window.pageYOffset - headerHeight - extraOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const categories = {
    application: [
      { 
        name: "Website Development", 
        icon: Rocket, 
        to: "/website-development", 
        features: ["Headless CMS Integration", "Advanced Animations", "Core Web Vitals Optimization"],
        description: "Stunning websites that load instantly and convert",
        stats: "2.1s avg load time",
        highlight: "Speed Focused"
      },
      { 
        name: "eCommerce Development", 
        icon: ShoppingCart, 
        to: "/e-Commerce-website-development", 
        features: ["One-Click Checkout", "AI Product Recommendations", "Multi-Currency Support"],
        description: "Revenue-driving stores with smart features",
        stats: "23% higher conversions",
        highlight: "Sales Booster"
      },
      { 
        name: "Website Maintenance", 
        icon: ShieldCheck, 
        to: "/websitemaintenance", 
        features: ["Automated Backups", "Malware Scanning", "Performance Optimization"],
        description: "Your website, always healthy and secure",
        stats: "Zero downtime guarantee",
        highlight: "Worry-Free"
      },
      { 
        name: "Custom Software Development", 
        icon: Code, 
        to: "/custom-software-development", 
        features: ["Microservices Architecture", "Cloud-Native Design", "Real-Time Synchronization"],
        description: "Enterprise software that scales with your growth",
        stats: "10,000+ concurrent users",
        highlight: "Enterprise Ready"
      },
      { 
        name: "Cross-Platform Application Development", 
        icon: Layers, 
        to: "/cross-platform-application-development",
        features: ["Native Performance", "Shared Business Logic", "Hot Reload Development"],
        description: "Write once, deploy everywhere with native feel",
        stats: "60% faster development",
        highlight: "Time Saver"
      },
      { 
        name: "Software Testing", 
        icon: Bug, 
        to: "/software-testing",
        features: ["AI-Powered Test Generation", "Visual Regression Testing", "Load Testing at Scale"],
        description: "Bulletproof testing for flawless user experiences",
        stats: "99.7% bug prevention",
        highlight: "Zero Defects"
      },
      { 
        name: "API Development", 
        icon: Plug, 
        to: "/api-development",
        features: ["GraphQL Federation", "Rate Limiting & Caching", "Webhook Orchestration"],
        description: "High-performance APIs that developers love",
        stats: "<50ms response time",
        highlight: "Developer Favorite"
      }
    ],
    performance: [
      { 
        name: "SEO", 
        icon: TrendingUp, 
        to: "/search-engine-optimization", 
        features: ["Schema Markup Implementation", "Technical Site Audits", "SERP Feature Optimization"],
        description: "Dominate search results with data-driven SEO",
        stats: "Top 3 ranking guarantee",
        highlight: "Ranking Master"
      },
      { 
        name: "SMO", 
        icon: Heart, 
        to: "/social-media-optimization", 
        features: ["Viral Content Strategy", "Influencer Partnerships", "Community Building"],
        description: "Turn followers into loyal brand advocates",
        stats: "400K+ followers gained",
        highlight: "Community Builder"
      },
      { 
        name: "PPC", 
        icon: Target, 
        to: "/pay-per-click", 
        features: ["Dynamic Ad Personalization", "Smart Bidding Strategies", "Cross-Channel Attribution"],
        description: "Every click optimized for maximum ROI",
        stats: "312% average ROAS",
        highlight: "ROI Champion"
      },
      { 
        name: "GDM", 
        icon: BarChart3, 
        to: "/google-display-marketing",
        features: ["Creative A/B Testing", "Programmatic Buying", "Brand Safety Controls"],
        description: "Display ads that captivate and convert",
        stats: "2.8% average CTR",
        highlight: "Creative Excellence"
      },
      { 
        name: "LinkedIn", 
        icon: Linkedin, 
        to: "/linkedin",
        features: ["Executive Thought Leadership", "Lead Scoring Integration", "Account-Based Marketing"],
        description: "B2B networking that drives real business",
        stats: "87% decision-maker reach",
        highlight: "B2B Authority"
      },
      { 
        name: "YouTube Marketing", 
        icon: Youtube, 
        to: "/youtube-marketing",
        features: ["Cinematic Video Production", "Trending Algorithm Optimization", "Monetization Strategies"],
        description: "Video content that goes viral and converts",
        stats: "2.3M avg video views",
        highlight: "Viral Creator"
      },
      { 
        name: "SMM", 
        icon: Users, 
        to: "/smm",
        features: ["Real-Time Crisis Management", "User-Generated Content", "Social Listening Intelligence"],
        description: "Social presence that builds lasting relationships",
        stats: "24/7 engagement",
        highlight: "Always Active"
      },
      { 
        name: "Mobile SEO", 
        icon: Smartphone, 
        to: "/mobile-seo",
        features: ["Voice Search Optimization", "Local Pack Domination", "App Store Optimization"],
        description: "Mobile-first optimization for the modern web",
        stats: "73% mobile traffic boost",
        highlight: "Mobile First"
      }
    ],
    mobile: [
      { 
        name: "Mobile App Development", 
        icon: Smartphone, 
        to: "/mobile-app-development",
        features: ["iOS & Android", "UI/UX Design", "App Store Optimization"],
        description: "Native mobile experiences users love",
        stats: "4.8★ avg rating",
        highlight: "User Favorite"
      },
      { 
        name: "iOS Development", 
        icon: Apple, 
        to: "/ios-development",
        features: ["Swift/SwiftUI", "App Store", "Apple Guidelines"],
        description: "Premium iOS apps for Apple ecosystem",
        stats: "App Store approved",
        highlight: "Apple Certified"
      },
      { 
        name: "Android Development", 
        icon: Smartphone, 
        to: "/android-development",
        features: ["Kotlin", "Material Design", "Google Play"],
        description: "Android apps following Material Design",
        stats: "Play Store featured",
        highlight: "Google Recommended"
      },
      { 
        name: "Hybrid Development", 
        icon: Layers, 
        to: "/hybrid-development",
        features: ["React Native", "Flutter", "Ionic"],
        description: "Cross-platform apps with native performance",
        stats: "50% faster delivery",
        highlight: "Time Efficient"
      }
    ],
    cyber: [
      { 
        name: "VAPT", 
        icon: ShieldCheck, 
        to: "/cyber-secuirity",
        features: ["Security Audits", "Penetration Testing", "Compliance"],
        description: "Comprehensive vulnerability assessments",
        stats: "ISO 27001 certified",
        highlight: "Certified Secure"
      },
      { 
        name: "OSInt", 
        icon: Search, 
        to: "/osint",
        features: ["Threat Intelligence", "Digital Footprint", "Risk Assessment"],
        description: "Intelligence gathering for threat prevention",
        stats: "Real-time monitoring",
        highlight: "Proactive Defense"
      },
      { 
        name: "ISMS", 
        icon: Lock, 
        to: "/isms",
        features: ["ISO 27001", "Security Policies", "Risk Management"],
        description: "Information security management systems",
        stats: "100% compliance",
        highlight: "Audit Ready"
      },
      { 
        name: "IAM", 
        icon: KeyRound, 
        to: "/iam",
        features: ["Single Sign-On", "Multi-Factor Auth", "Role Management"],
        description: "Identity and access management solutions",
        stats: "Zero breach record",
        highlight: "Bulletproof Security"
      },
      { 
        name: "Cyber Security Consulting", 
        icon: UserCheck, 
        features: ["Security Strategy", "Incident Response", "Training"],
        description: "Expert cybersecurity guidance and support",
        stats: "15+ years expertise",
        highlight: "Expert Guidance"
      },
      { 
        name: "Data Leakage Monitoring", 
        icon: Eye, 
        to: "/data-leakage-monitoring",
        features: ["DLP Solutions", "Real-time Monitoring", "Compliance"],
        description: "Prevent data breaches before they happen",
        stats: "99.9% detection rate",
        highlight: "Prevention First"
      }
    ],
    pim: [
      { 
        name: "Informatica", 
        icon: Film, 
        to: "/informatica", 
        features: ["Data Integration", "ETL Processes", "Data Quality"],
        description: "Enterprise data integration platform",
        stats: "Certified partner",
        highlight: "Official Partner"
      },
      { 
        name: "PIM Development", 
        icon: Cog, 
        to: "/pim-development",
        features: ["Product Catalogs", "Data Syndication", "Workflow Management"],
        description: "Centralized product information management",
        stats: "1M+ products managed",
        highlight: "Scale Ready"
      },
      { 
        name: "MDM", 
        icon: Database, 
        features: ["Data Governance", "Data Quality", "Integration"],
        description: "Master data management for consistency",
        stats: "99.9% data accuracy",
        highlight: "Data Perfection"
      },
      { 
        name: "DAMS", 
        icon: Image, 
        features: ["Asset Organization", "Version Control", "Distribution"],
        description: "Digital asset management systems",
        stats: "10TB+ storage",
        highlight: "Unlimited Assets"
      },
      { 
        name: "IDMC", 
        icon: Plug, 
        features: ["Cloud Native", "AI/ML Integration", "Scalability"],
        description: "Intelligent data management cloud",
        stats: "AI-powered insights",
        highlight: "AI Enhanced"
      },
      { 
        name: "Cloud Application Integration", 
        icon: Cloud, 
        to: "/cloud-application-integration",
        features: ["API Integration", "Workflow Automation", "Real-time Sync"],
        description: "Seamless cloud application connectivity",
        stats: "500+ connectors",
        highlight: "Universal Connect"
      },
      { 
        name: "Data Quality", 
        icon: CheckCircle, 
        features: ["Data Profiling", "Cleansing", "Validation"],
        description: "Ensure data accuracy and completeness",
        stats: "99.8% clean data",
        highlight: "Quality Guaranteed"
      },
      { 
        name: "Cloud Data Governance and Catalog", 
        icon: Network, 
        features: ["Data Catalog", "Governance Policies", "Compliance"],
        description: "Comprehensive data governance framework",
        stats: "Full compliance",
        highlight: "Governance Excellence"
      }
    ],
    crm: [
      { 
        name: "Custom CRM", 
        icon: Users, 
        to: "/custom-crm",
        features: ["Custom Workflows", "Integration", "Reporting"],
        description: "Tailored CRM solutions for your business",
        stats: "30% sales increase",
        highlight: "Sales Booster"
      },
      { 
        name: "Automotive CRM", 
        icon: Car, 
        to: "/automotive-crm",
        features: ["Lead Management", "Service Scheduling", "Inventory Tracking"],
        description: "Specialized CRM for automotive industry",
        stats: "Industry focused",
        highlight: "Auto Expert"
      },
      { 
        name: "Manufacturing CRM", 
        icon: Building, 
        to: "/manufacturing-crm",
        features: ["Order Management", "Production Tracking", "Supplier Management"],
        description: "Manufacturing-focused CRM solutions",
        stats: "25% efficiency gain",
        highlight: "Production Optimized"
      },
      { 
        name: "Real Estate CRM", 
        icon: Home, 
        to: "/real-estate-crm",
        features: ["Property Management", "Lead Tracking", "Commission Tracking"],
        description: "Real estate CRM for agents and brokers",
        stats: "40% faster deals",
        highlight: "Deal Accelerator"
      }
    ],
    erp: [
      { 
        name: "ERP Development", 
        icon: Briefcase, 
        features: ["Process Automation", "Resource Planning", "Analytics"],
        description: "Comprehensive enterprise resource planning",
        stats: "360° business view",
        highlight: "Complete Solution"
      },
      { 
        name: "HR Management", 
        icon: Users, 
        features: ["Employee Portal", "Payroll Integration", "Performance Management"],
        description: "Human resource management systems",
        stats: "50% HR efficiency",
        highlight: "People First"
      },
      { 
        name: "SCM", 
        icon: Truck, 
        to: "/scm",
        features: ["Inventory Management", "Logistics Tracking", "Supplier Management"],
        description: "Supply chain management optimization",
        stats: "20% cost reduction",
        highlight: "Cost Saver"
      },
      { 
        name: "LMS", 
        icon: BookOpen, 
        to: "/lms",
        features: ["Course Management", "Progress Tracking", "Assessment Tools"],
        description: "Learning management systems for education",
        stats: "95% completion rate",
        highlight: "Learning Focused"
      }
    ],
    genai: [
      { 
        name: "Agentic AI", 
        icon: Bot, 
        to: "/agentic-ai",
        features: ["Autonomous Task Execution", "Multi-Agent Orchestration", "Goal-Oriented Planning"],
        description: "AI agents that work independently to achieve complex goals",
        stats: "95% task completion rate",
        highlight: "Autonomous Intelligence"
      },
      { 
        name: "Chat GPT", 
        icon: Bot, 
        to: "/chatgpt",
        features: ["Custom Training", "API Integration", "Conversation Design"],
        description: "AI-powered conversational solutions",
        stats: "Human-like responses",
        highlight: "AI Breakthrough"
      },
      { 
        name: "Chatbot", 
        icon: MessageCircle, 
        to: "/chatbot",
        features: ["Natural Language Processing", "Multi-platform", "Analytics"],
        description: "Intelligent chatbots for customer service",
        stats: "24/7 availability",
        highlight: "Always Available"
      }
    ],
    managed: [
      { 
        name: "Shared Hosting", 
        icon: Server, 
        to: "/managed-cloud-services", 
        features: ["cPanel Access", "SSL Certificates", "24/7 Support"],
        description: "Reliable shared hosting solutions",
        stats: "99.9% uptime SLA",
        highlight: "Reliable Choice"
      },
      { 
        name: "VPS Hosting", 
        icon: HardDrive, 
        to: "/vps-hosting", 
        features: ["Root Access", "Scalable Resources", "Backup Solutions"],
        description: "Virtual private servers with full control",
        stats: "Dedicated resources",
        highlight: "Full Control"
      },
      { 
        name: "AWS Services", 
        icon: Cloud, 
        to: "/aws-services", 
        features: ["EC2 & S3", "Auto Scaling", "Security Groups"],
        description: "Managed AWS cloud infrastructure",
        stats: "AWS certified",
        highlight: "Cloud Native"
      },
      { 
        name: "DevOps", 
        icon: Wrench, 
        features: ["CI/CD Pipelines", "Containerization", "Monitoring"],
        description: "DevOps practices for faster deployments",
        stats: "10x faster deploys",
        highlight: "Speed Demon"
      },
      { 
        name: "Cloud Migration", 
        icon: CloudUpload, 
        to: "/cloud-migration",
        features: ["Migration Planning", "Data Transfer", "Post-migration Support"],
        description: "Seamless cloud migration services",
        stats: "Zero downtime",
        highlight: "Smooth Transition"
      }
    ]
  };

  const categoryLabels = {
    application: { label: "Application Programming", icon: Globe },
    performance: { label: "Performance Marketing", icon: TrendingUp },
    mobile: { label: "Mobile App Development", icon: Smartphone },
    cyber: { label: "Cyber Security", icon: Shield },
    pim: { label: "PIM", icon: Database },
    crm: { label: "CRM", icon: Users },
    erp: { label: "ERP", icon: Briefcase },
    genai: { label: "Gen AI Development", icon: Bot },
    managed: { label: "Managed Cloud Services", icon: Cloud }
  };

  const categoryTaglines = {
    application: "High‑performance websites and software engineered for scale.",
    performance: "Attract, convert and grow with data‑driven marketing.",
    mobile: "Delightful, fast and secure mobile experiences.",
    cyber: "Proactive security that protects, prevents and complies.",
    pim: "Structured product data ready to publish at scale.",
    crm: "Stronger relationships and faster deals with tailored CRM.",
    erp: "Unified operations that unlock efficiency end‑to‑end.",
    genai: "Practical AI that ships value—responsibly and fast.",
    managed: "Reliable cloud. Managed, monitored and optimized."
  };

  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Track viewport width for responsive button visibility
  const [viewportWidth, setViewportWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);
  useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);



  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term) {
      setActiveFilter('search');
    } else {
      setActiveFilter('all');
    }
  };

  const getSearchSuggestions = () => {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    const suggestions = [];

    Object.entries(categories).forEach(([categoryKey, services]) => {
      services.forEach(service => {
        if (service.name.toLowerCase().includes(lowerCaseSearchTerm)) {
          suggestions.push({
            name: service.name,
            category: categoryLabels[categoryKey].label,
            categoryKey: categoryKey,
            icon: categoryLabels[categoryKey].icon,
            to: service.to
          });
        }
      });
    });

    return suggestions.slice(0, 5); // Limit to 5 suggestions
  };

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    if (filter === 'search') {
      setSearchTerm(''); // Clear search term when filtering
    }
  };

  // Define service priorities and categories
  const mostRequestedServices = [
    'Website Development',
    'Agentic AI',
    'eCommerce Development', 
    'SEO',
    'Mobile App Development',
    'Custom CRM',
    'VAPT',
    'Informatica',
    'Shared Hosting'
  ];

  const popularServices = [
    'Agentic AI',
    'Website Development',
    'eCommerce Development',
    'SEO',
    'PPC',
    'Mobile App Development',
    'Custom Software Development',
    'VAPT',
    'Chatbot',
    'AWS Services',
    'ERP Development'
  ];

  const newServices = [
    'Agentic AI',
    'Gen AI Development',
    'Chat GPT',
    'Cloud Data Governance and Catalog',
    'IDMC',
    'Data Leakage Monitoring',
    'Cross-Platform Application Development'
  ];

  const filteredServices = (() => {
    if (activeFilter === 'search') {
      return Object.entries(categories).flatMap(([categoryKey, services]) =>
        services.filter(service => service.name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (activeFilter === 'all') {
      return categories[activeCategory];
    }
    
    if (activeFilter === 'most-requested') {
      return Object.entries(categories).flatMap(([categoryKey, services]) =>
        services.filter(service => mostRequestedServices.includes(service.name))
      );
    }
    
    if (activeFilter === 'popular') {
      return Object.entries(categories).flatMap(([categoryKey, services]) =>
        services.filter(service => popularServices.includes(service.name))
      );
    }
    
    if (activeFilter === 'new-services') {
      return Object.entries(categories).flatMap(([categoryKey, services]) =>
        services.filter(service => newServices.includes(service.name))
      );
    }
    
    return categories[activeCategory];
  })();

  return (
    <React.Fragment>
      <Header2 />
      <div className="min-h-screen bg-white" style={{ position: 'relative', zIndex: 0 }}>
      {/* Breadcrumbs */}
      <nav className="bg-transparent" aria-label="Breadcrumb">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-2 mt-2 mb-0">
          <ol className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl relative z-10 text-xs md:text-sm list-none pl-0" style={{ listStyle: 'none' }}>
            <li>
              <NavLink to="/" className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900">
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-emerald-50 text-emerald-700">
                  <Home size={12} />
                </span>
                <span className="hidden sm:inline px-1.5 py-0.5 rounded-md bg-white">Home</span>
              </NavLink>
            </li>
            <li className="text-slate-400" aria-hidden="true">
              <ChevronRight size={14} />
            </li>
            <li className="text-slate-800 font-medium px-1.5 py-0.5 rounded-md bg-white">Services</li>
          </ol>
        </div>
      </nav>
      {/* Hero Section (customized for Services) */}
      <div className="relative pt-2 md:pt-3 pb-8 md:pb-10 flex items-center justify-center bg-white" style={{ zIndex: 0 }}>
        <div className="text-center px-6 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm mb-6">
            <Layers size={16} style={{ color: "#226b6d" }} />
            <span className="text-sm font-medium" style={{ color: "#226b6d" }}>
              End‑to‑end digital services
            </span>
          </div>

          <h1 className="text-6xl md:text-7xl font-light mb-4 bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">
            Services That Drive Growth
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 mb-4 max-w-3xl mx-auto">
            Strategy, design, engineering and marketing—aligned to your goals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact-us"
              className="group px-8 py-4 text-white rounded-2xl font-medium text-lg transition-colors transition-transform duration-200 hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-[#e6f4f6] border-2 border-transparent"
              style={{ backgroundColor: "#226b6d" }}
              aria-label="Get a strategy call"
            >
              <span className="flex items-center gap-2">
                Get a Strategy Call
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
          </div>

          {/* Quick trust bullets */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-xl mx-auto">
            {[{ label: 'Security-first', icon: Shield }, { label: 'Performance‑led', icon: TrendingUp }, { label: 'Global delivery', icon: Globe }].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg" style={{ background: '#e6f4f6' }}>
                    <Icon size={14} style={{ color: '#226b6d' }} />
                  </span>
                  <span className="text-sm font-medium text-slate-800 whitespace-nowrap">{item.label}</span>
                </div>
              );
            })}
          </div>

          
        </div>
      </div>

              {/* Main Content */}
        <div id="services" ref={serviceCategoriesRef} className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 lg:py-12">
          
          {/* Enhanced Search and Filters Section */}
          <div className="mb-8 lg:mb-8 order-2 lg:order-none">
            {/* Search Bar - Full width on mobile */}
            <div className="mb-3 md:mb-4 lg:mb-0 lg:hidden">
              <div className="relative group w-full">
                {/* Search Icon */}
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <Search size={18} className="text-slate-400 group-focus-within:text-emerald-600 transition-all duration-300" />
                </div>
                
                {/* Input Field */}
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="w-full pl-12 pr-3 py-2.5 text-slate-700 placeholder-slate-400 bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400/60 focus:bg-white transition-all duration-300 text-xs font-medium shadow-sm hover:shadow-md hover:border-slate-300/80 focus:shadow-lg"
                />
                
                {/* Subtle gradient overlay on focus */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/3 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Search Suggestions Dropdown */}
                {searchTerm && getSearchSuggestions().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md border border-emerald-200/50 rounded-2xl shadow-2xl shadow-emerald-500/10 z-50 max-h-72 overflow-y-auto">
                    <div className="p-2">
                      <div className="text-xs font-medium text-emerald-600 px-3 py-2 border-b border-emerald-100/50">
                        Search Results ({getSearchSuggestions().length})
                      </div>
                      {getSearchSuggestions().map((service, index) => (
                        <button
                          key={`${service.categoryKey}-${index}`}
                          onClick={() => {
                            if (service.to) {
                              navigate(service.to);
                            } else {
                              handleSearch(service.name);
                              setActiveCategory(service.categoryKey);
                            }
                          }}
                          className="w-full px-3 py-3 text-left hover:bg-emerald-50/80 hover:border-emerald-200/30 transition-all duration-200 rounded-xl border border-transparent hover:border-emerald-200/30 group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl group-hover:from-emerald-100 group-hover:to-emerald-200/50 transition-all duration-200 shadow-sm">
                              {React.createElement(service.icon, { size: 16, className: "text-emerald-600 group-hover:text-emerald-700 transition-colors duration-200" })}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors duration-200 truncate">{service.name}</div>
                              <div className="text-xs text-slate-500 group-hover:text-emerald-600 transition-colors duration-200 truncate">{service.category}</div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <ArrowRight size={14} className="text-emerald-500" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Combined Layout for Desktop and Mobile Filter Buttons */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-2 lg:gap-3">
              {/* Desktop Search Bar */}
              <div className="hidden lg:block flex-1 min-w-0 relative">
              <div className="relative group">
                {/* Search Icon */}
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
                  <Search size={18} className="text-slate-400 group-focus-within:text-emerald-600 transition-all duration-300" />
                </div>
                
                {/* Input Field */}
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchTerm}
                  onChange={(e) => handleSearch(e.target.value)}
                    className="w-full pl-12 pr-3 py-3 text-slate-700 placeholder-slate-400 bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400/60 focus:bg-white transition-all duration-300 text-sm font-medium shadow-sm hover:shadow-md hover:border-slate-300/80 focus:shadow-lg"
                />
                
                {/* Subtle gradient overlay on focus */}
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500/3 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Search Suggestions Dropdown */}
                {searchTerm && getSearchSuggestions().length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md border border-emerald-200/50 rounded-2xl shadow-2xl shadow-emerald-500/10 z-50 max-h-72 overflow-y-auto">
                    <div className="p-2">
                      <div className="text-xs font-medium text-emerald-600 px-3 py-2 border-b border-emerald-100/50">
                        Search Results ({getSearchSuggestions().length})
                      </div>
                      {getSearchSuggestions().map((service, index) => (
                        <button
                          key={`${service.categoryKey}-${index}`}
                          onClick={() => {
                            if (service.to) {
                              navigate(service.to);
                            } else {
                              handleSearch(service.name);
                              setActiveCategory(service.categoryKey);
                            }
                          }}
                          className="w-full px-3 py-3 text-left hover:bg-emerald-50/80 hover:border-emerald-200/30 transition-all duration-200 rounded-xl border border-transparent hover:border-emerald-200/30 group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-xl group-hover:from-emerald-100 group-hover:to-emerald-200/50 transition-all duration-200 shadow-sm">
                              {React.createElement(service.icon, { size: 16, className: "text-emerald-600 group-hover:text-emerald-700 transition-colors duration-200" })}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors duration-200 truncate">{service.name}</div>
                              <div className="text-xs text-slate-500 group-hover:text-emerald-600 transition-colors duration-200 truncate">{service.category}</div>
                            </div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                              <ArrowRight size={14} className="text-emerald-500" />
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

              {/* Filter Buttons - Horizontal scroll on mobile */}
              <div className="flex gap-2 md:gap-2 lg:gap-2 flex-none overflow-x-auto pb-1 -mb-1 scrollbar-hide">
              <button 
                onClick={() => handleFilterChange('all')}
                  className={`group relative px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-2.5 border rounded-xl font-medium text-xs lg:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 flex items-center gap-2 lg:gap-2 shadow-sm hover:shadow-md backdrop-blur-sm overflow-hidden whitespace-nowrap flex-shrink-0 ${
                  activeFilter === 'all' 
                    ? 'bg-emerald-100/80 text-emerald-700 border-emerald-300/60' 
                    : 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60 hover:bg-emerald-100/80 hover:border-emerald-300/60'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <Layers size={12} className="relative z-10 group-hover:scale-110 transition-transform duration-200 flex-shrink-0" />
                <span className="relative z-10">All Services</span>
              </button>
              {viewportWidth >= 444 && (
                <>
                <button 
                  onClick={() => handleFilterChange('most-requested')}
                    className={`group relative px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-2.5 border rounded-xl font-medium text-xs lg:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 flex items-center gap-2 lg:gap-2 shadow-sm hover:shadow-md backdrop-blur-sm overflow-hidden whitespace-nowrap flex-shrink-0 ${
                    activeFilter === 'most-requested' 
                      ? 'bg-emerald-100/80 text-emerald-700 border-emerald-300/60' 
                      : 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60 hover:bg-emerald-100/80 hover:border-emerald-300/60'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Trophy size={12} className="relative z-10 group-hover:scale-110 transition-transform duration-200 flex-shrink-0" />
                  <span className="relative z-10">Most Requested</span>
                </button>
                
                <button 
                  onClick={() => handleFilterChange('popular')}
                    className={`group relative px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-2.5 border rounded-xl font-medium text-xs lg:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 flex items-center gap-2 lg:gap-2 shadow-sm hover:shadow-md backdrop-blur-sm overflow-hidden whitespace-nowrap flex-shrink-0 ${
                    activeFilter === 'popular' 
                      ? 'bg-emerald-100/80 text-emerald-700 border-emerald-300/60' 
                      : 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60 hover:bg-emerald-100/80 hover:border-emerald-300/60'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <TrendingUp size={12} className="relative z-10 group-hover:scale-110 transition-transform duration-200 flex-shrink-0" />
                  <span className="relative z-10">Popular</span>
                </button>
                {viewportWidth >= 584 && (
                <button 
                  onClick={() => handleFilterChange('new-services')}
                    className={`group relative px-3 md:px-3 lg:px-4 py-2 md:py-2 lg:py-2.5 border rounded-xl font-medium text-xs lg:text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 flex items-center gap-2 lg:gap-2 shadow-sm hover:shadow-md backdrop-blur-sm overflow-hidden whitespace-nowrap flex-shrink-0 ${
                    activeFilter === 'new-services' 
                      ? 'bg-emerald-100/80 text-emerald-700 border-emerald-300/60' 
                      : 'bg-emerald-50/80 text-emerald-700 border-emerald-200/60 hover:bg-emerald-100/80 hover:border-emerald-300/60'
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Star size={12} className="relative z-10 group-hover:scale-110 transition-transform duration-200 flex-shrink-0" />
                  <span className="relative z-10">New Services</span>
                </button>
                )}
                </>
              )}
              </div>
            </div>
          </div>
          
          {/* Category Selector - use mobile layout across all widths */}
          <div className="mb-3 order-1">
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Select Category</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-1.5">
              {Object.entries(categoryLabels).map(([key, { label, icon: Icon }]) => (
                <button
                  key={key}
                  type="button"
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all duration-300 border ${
                    activeCategory === key 
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-700' 
                      : 'bg-white border-gray-200 text-gray-600 hover:border-emerald-200'
                  }`}
                  onClick={() => handleCategoryChange(key)}
                >
                  <div className={`p-1 rounded-md ${
                    activeCategory === key ? 'bg-emerald-100' : 'bg-gray-100'
                  }`}>
                    <Icon size={14} />
                  </div>
                  <span className="text-xs font-medium text-center leading-tight">{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-8 lg:gap-12">
            {/* Desktop Sidebar - hidden to keep mobile layout consistent at all widths */}
            <div className="hidden w-80 xl:w-96 flex-shrink-0">
              <div className="sticky top-6">
                <div className="relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg p-4 xl:p-5">
                  <div className="relative z-10 mb-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      <span className="text-xs font-semibold tracking-wide uppercase">Explore</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-1">Service Categories</h2>
                    <p className="text-gray-600">Choose a category to explore our services</p>
                    <div className="mt-3 h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent" />
                  </div>

                  <div className="relative z-10 space-y-1.5 pr-0.5">
                    {Object.entries(categoryLabels).map(([key, { label, icon: Icon }]) => (
                      <button
                        key={key}
                        type="button"
                        className={`relative w-full group p-3 rounded-xl transition-all duration-300 text-left border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200/30 ${
                          activeCategory === key 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-1 ring-inset ring-emerald-200/50' 
                            : 'bg-white text-gray-700 border-gray-200 hover:bg-emerald-50 hover:border-emerald-200'
                        }`}
                        onClick={() => handleCategoryChange(key)}
                        aria-pressed={activeCategory === key}
                      >
                        <span className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl transition-colors ${activeCategory === key ? 'bg-emerald-500' : 'bg-transparent group-hover:bg-emerald-300/70'}`} />
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className={`p-2 rounded-lg transition-colors ${
                              activeCategory === key 
                                ? 'bg-emerald-100 text-emerald-600' 
                                : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-600'
                            }`}>
                              <Icon size={18} />
                            </div>
                            <span className={`font-medium text-sm transition-colors truncate ${
                              activeCategory === key 
                                ? 'text-emerald-700' 
                                : 'text-gray-700 group-hover:text-emerald-700'
                            }`} title={label}>
                              {label}
                            </span>
                          </div>
                          <span className={`inline-flex items-center justify-center transition-all duration-200 ${activeCategory === key ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1'} `}>
                            <ArrowRight size={14} className={`${activeCategory === key ? 'text-emerald-500' : 'text-transparent'}`} />
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 min-w-0">
              {/* Category Header - with smooth transition */}
              <div className="mb-4 transition-all duration-500 ease-out" ref={categoryHeaderRef}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl transform transition-all duration-300">
                    {activeFilter === 'all' ? 
                      React.createElement(categoryLabels[activeCategory].icon, { size: 24 }) :
                      React.createElement(
                        activeFilter === 'most-requested' ? Trophy :
                        activeFilter === 'popular' ? TrendingUp :
                        activeFilter === 'new-services' ? Star : Layers, 
                        { size: 24 }
                      )
                    }
                  </div>
                  <div>
                    <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1 transition-all duration-300">
                      {activeFilter === 'all' ? 
                        categoryLabels[activeCategory].label :
                        activeFilter === 'most-requested' ? 'Most Requested Services' :
                        activeFilter === 'popular' ? 'Popular Services' :
                        activeFilter === 'new-services' ? 'New Services' :
                        categoryLabels[activeCategory].label
                      }
                    </h2>
                    <div className="w-12 h-0.5 bg-gradient-to-r from-emerald-400 to-emerald-600 rounded-full transition-all duration-500" />
                  </div>
                </div>
                <p className="text-base text-gray-600 leading-relaxed max-w-3xl transition-all duration-300">
                  {activeFilter === 'all' ? 
                    categoryTaglines[activeCategory] :
                    activeFilter === 'most-requested' ? 'Our most requested services across all categories.' :
                    activeFilter === 'popular' ? 'Trending services that our clients love the most.' :
                    activeFilter === 'new-services' ? 'Latest and newest service offerings from our team.' :
                    categoryTaglines[activeCategory]
                  }
                  {(activeFilter !== 'all' && activeFilter !== 'search') && (
                    <span className="ml-2 text-sm font-medium text-emerald-600">
                      ({filteredServices.length} services found)
                    </span>
                  )}
                </p>
              </div>

              {/* Services Grid - with staggered animation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {filteredServices.length > 0 ? (
                filteredServices.map((service, index) => {
                  const IconComponent = service.icon;
                  
                  // Find which category this service belongs to
                  let serviceCategory = activeCategory;
                  if (activeFilter !== 'all' && activeFilter !== 'search') {
                    for (const [catKey, services] of Object.entries(categories)) {
                      if (services.some(s => s.name === service.name)) {
                        serviceCategory = catKey;
                        break;
                      }
                    }
                  }
                  
                  return (
                    <NavLink 
                        key={`${serviceCategory}-${service.name}-${index}`} 
                      to={service.to || '#'} 
                      onClick={(e) => { if (!service.to) { e.preventDefault(); } }}
                        className={`block group transition-all duration-300 md:hover:scale-[1.015] md:hover:-translate-y-0.5 hover:scale-[1.01] hover:-translate-y-0.5`}
                        style={{
                          animation: `fadeInUp 0.35s ease-out forwards`,
                          animationDelay: `${index * 0.08}s`,
                          opacity: 0,
                          transform: 'translateY(12px)'
                        }}
                      >
                      <div className="min-h-[160px] bg-gradient-to-br from-white via-slate-50/50 to-emerald-50/30 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg shadow-slate-200/50 hover:shadow-md hover:shadow-emerald-500/15 md:hover:shadow-xl md:hover:shadow-emerald-500/20 hover:border-emerald-300/30 md:hover:border-emerald-300/40 transition-all duration-300 relative overflow-hidden group-hover:bg-gradient-to-br group-hover:from-emerald-50/20 group-hover:via-slate-50/20 group-hover:to-emerald-100/30">
                        {/* Animated Background Elements - Reduced for large screens */}
                        <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-emerald-400/5 to-transparent rounded-full blur-lg group-hover:scale-110 md:group-hover:scale-105 group-hover:from-emerald-400/10 transition-all duration-300" />
                        <div className="absolute -bottom-3 -left-3 w-10 h-10 bg-gradient-to-tr from-emerald-300/6 to-transparent rounded-full blur-md group-hover:scale-120 md:group-hover:scale-110 group-hover:from-emerald-300/12 transition-all duration-400" />
                        <div className="absolute top-1/2 left-1/2 w-5 h-5 bg-gradient-to-r from-emerald-200/4 to-transparent rounded-full blur-sm opacity-0 group-hover:opacity-100 group-hover:scale-125 md:group-hover:scale-100 transition-all duration-300 transform -translate-x-1/2 -translate-y-1/2" />
                        
                        <div className="relative z-10 h-full p-3 flex flex-col justify-between">
                          {/* Header with Icon and Title */}
                          <div className="flex items-start gap-2.5 mb-1.5">
                            <div className="w-8 h-8 bg-white border-2 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:shadow-md"
                              style={{ borderColor: '#bfe3e4', color: '#226b6d' }}>
                              <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
                                <IconComponent size={16} />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-base font-bold text-slate-900 transition-colors duration-200 leading-tight line-clamp-2">
                                {service.name}
                              </h3>
                              
                            </div>
                          </div>
                          
                          {/* Key Features - Vertical List */}
                          <div className="flex-1 mb-1.5">
                            <ul className="text-xs text-gray-600 leading-snug transition-colors duration-200 group-hover:text-gray-800 space-y-1">
                              {service.features.slice(0, 2).map((feature, idx) => (
                                <li
                                  key={idx}
                                  className="line-clamp-1"
                                  style={{
                                    transitionDelay: `${idx * 80}ms`,
                                    color: '#475569'
                                  }}
                                >
                                  • {feature}
                                </li>
                              ))}
                                                            <li className="line-clamp-1" style={{ color: '#475569' }}>• Custom</li>
                            </ul>
                            
                            {/* Category Badge - positioned between features and stats */}
                            {(activeFilter !== 'all' && activeFilter !== 'search') && (
                              <div className="mt-0 mb-0">
                                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-200">
                                  {React.createElement(categoryLabels[serviceCategory].icon, { size: 10 })}
                                  <span className="hidden sm:inline">{categoryLabels[serviceCategory].label}</span>
                                  <span className="sm:hidden">{categoryLabels[serviceCategory].label.split(' ')[0]}</span>
                                </span>
                              </div>
                            )}
                          </div>
                          
                          {/* Stats and Action */}
                          <div className={`${(activeFilter !== 'all' && activeFilter !== 'search') ? 'pt-1' : 'pt-1.5'} border-t border-gray-200 group-hover:border-emerald-300 transition-all duration-300`}>
                            <div className="flex items-center justify-between">
                              {service.stats && (
                                <div className="flex items-center gap-1 transition-all duration-300 md:group-hover:scale-105 group-hover:scale-[1.02]"
                                  style={{ color: '#226b6d' }}>
                                  <TrendingUp size={10} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
                                  <span className="text-xs font-medium line-clamp-1">{service.stats}</span>
                                </div>
                              )}
                              <div className="flex items-center font-medium text-xs transition-all duration-300 md:group-hover:scale-105 group-hover:scale-[1.02]"
                                style={{ color: '#226b6d' }}>
                                <span className="transition-colors duration-200">Explore</span>
                                <ArrowUpRight size={10} className="ml-1 transition-transform duration-300 md:group-hover:translate-x-0.5 md:group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>
                            </div>
                        </div>
                      </div>
                    </div>
                  </NavLink>
                );
              })
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
                  <Search size={24} className="text-emerald-500" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No services found
                </h3>
                <p className="text-gray-600 mb-4 max-w-md">
                  {activeFilter === 'search' 
                    ? `No services match "${searchTerm}" in this category.`
                    : `No ${activeFilter.replace('-', ' ')} services available in this category.`
                  }
                </p>
                <button
                  onClick={() => handleFilterChange('all')}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  View All Services
                </button>
              </div>
            )}
            </div>
          </div>
        </div>
      </div>
      </div>
      <Footer2 />

      {/* Add CSS animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </React.Fragment>
  );
}

export default ServicesPage;