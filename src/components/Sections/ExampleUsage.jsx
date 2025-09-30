import React from "react";
import { 
  Breadcrumbs, 
  Hero, 
  WhyUs, 
  ClientList, 
  VideoFAQ, 
  Technologies, 
  MaintenanceMigration, 
  Testimonials, 
  FAQ, 
  CTA 
} from "./index";
import { 
  BarChart3, 
  Smile, 
  Handshake, 
  Shield, 
  Zap, 
  Clock, 
  Trophy, 
  Star, 
  MessageCircle, 
  Globe, 
  ArrowRight, 
  ArrowUpRight,
  Play,
  CheckCircle,
  Wrench,
  RefreshCcw,
  Server,
  Database,
  FileCode
} from "lucide-react";

// Example: SEO Services Page
const SEOServicesPage = () => {
  // Custom data for SEO services
  const seoData = {
    breadcrumbs: [
      { label: "Home", path: "/", showIcon: true },
      { label: "Services", path: "/services" },
      { label: "SEO Services", path: null, isCurrent: true }
    ],
    
    hero: {
      badge: {
        icon: Trophy,
        text: "Top-rated SEO agency",
        iconColor: "#226b6d"
      },
      title: "SEO Services",
      subtitle: "Boost your search rankings and drive organic traffic with our proven SEO strategies.",
      primaryButton: {
        text: "Get SEO Audit",
        onClick: () => console.log("SEO Audit clicked"),
        icon: ArrowRight
      },
      secondaryButton: {
        text: "View Case Studies",
        onClick: () => console.log("Case Studies clicked"),
        icon: ArrowUpRight
      },
      stats: [
        { value: "300+", label: "Rankings Improved", icon: BarChart3 },
        { value: "95%", label: "Client Retention", icon: Smile },
        { value: "8 yrs", label: "Experience", icon: Handshake },
        { value: "24/7", label: "Monitoring", icon: Shield }
      ]
    },

    whyUs: {
      title: "Why Choose Our SEO Services?",
      subtitle: "We're not just SEO experts — we're your growth partners",
      features: [
        {
          icon: Zap,
          title: "Lightning Fast Results",
          description: "See improvements in rankings within 30-60 days."
        },
        {
          icon: Shield,
          title: "White-Hat Only",
          description: "Ethical SEO practices that build lasting authority."
        },
        {
          icon: Handshake,
          title: "Transparent Reporting",
          description: "Monthly reports with clear metrics and insights."
        }
      ],
      stats: [
        { value: "300+", label: "Websites Optimized", icon: BarChart3 },
        { value: "95%", label: "Client Satisfaction", icon: Smile },
        { value: "8 yrs", label: "Industry Experience", icon: Clock }
      ]
    },

    clients: [
      { name: 'SEO Client 1', countries: ['USA', 'CAN'], image: '/images/seo-client1.jpg' },
      { name: 'SEO Client 2', countries: ['UK'], image: '/images/seo-client2.jpg' },
      { name: 'SEO Client 3', countries: ['AUS', 'NZ'], image: '/images/seo-client3.jpg' }
    ],

    videoFaq: {
      title: "SEO Strategy Explained",
      subtitle: "Watch our comprehensive guide to understanding SEO and how we can help your business grow.",
      videoId: "SEO_VIDEO_ID",
      videoTitle: "Complete SEO Strategy Guide",
      features: [
        {
          icon: BarChart3,
          title: "Keyword Research",
          description: "Data-driven keyword analysis and strategy"
        },
        {
          icon: Shield,
          title: "Technical SEO",
          description: "Site speed, mobile optimization, and crawlability"
        },
        {
          icon: Handshake,
          title: "Content Strategy",
          description: "SEO-optimized content creation and optimization"
        }
      ]
    },

    technologies: [
      "Google Analytics", "Google Search Console", "SEMrush", "Ahrefs", 
      "Screaming Frog", "GTmetrix", "PageSpeed Insights", "Schema Markup",
      "Core Web Vitals", "Local SEO", "E-A-T Optimization", "Link Building"
    ],

    maintenance: {
      icon: Wrench,
      title: "Ongoing SEO Maintenance",
      description: "Continuous optimization to maintain and improve your rankings.",
      features: [
        { icon: CheckCircle, text: "Monthly keyword tracking and analysis" },
        { icon: Shield, text: "Technical SEO audits and fixes" },
        { icon: Zap, text: "Content optimization and updates" },
        { icon: Clock, text: "Performance monitoring and reporting" }
      ]
    },

    migration: {
      icon: RefreshCcw,
      title: "SEO Migration Services",
      description: "Seamless website migrations without losing SEO value.",
      features: [
        { icon: Server, text: "URL structure preservation and redirects" },
        { icon: Database, text: "Content migration with SEO optimization" },
        { icon: FileCode, text: "Meta data and schema markup transfer" },
        { icon: Shield, text: "Ranking preservation and monitoring" }
      ]
    },

    testimonials: [
      { text: "Our organic traffic increased by 300% in just 6 months!", author: "John Smith", company: "Tech Startup", video: "https://www.youtube.com/embed/SEO_TESTIMONIAL_1" },
      { text: "Professional service with excellent communication throughout.", author: "Sarah Johnson", company: "E-commerce Store", video: "https://www.youtube.com/embed/SEO_TESTIMONIAL_2" }
    ],

    faqs: [
      {
        question: "How long does it take to see SEO results?",
        answer: "Typically, you can expect to see initial improvements in 30-60 days, with significant results appearing within 3-6 months. However, this timeline can vary based on your industry, competition, and current website state."
      },
      {
        question: "Do you provide monthly SEO reports?",
        answer: "Yes, we provide comprehensive monthly reports that include keyword rankings, organic traffic growth, technical SEO improvements, and actionable recommendations for continued optimization."
      },
      {
        question: "What's included in your SEO audit?",
        answer: "Our SEO audit covers technical SEO, on-page optimization, content analysis, backlink profile, local SEO factors, and provides a detailed action plan with prioritized recommendations."
      }
    ],

    cta: {
      title: "Ready to Dominate",
      titleHighlight: "Search Results?",
      subtitle: "Let's boost your organic visibility and drive qualified traffic to your website.",
      primaryButton: {
        text: "Get Free SEO Audit",
        onClick: () => console.log("Free SEO Audit clicked"),
        icon: ArrowRight
      },
      secondaryButton: {
        text: "Schedule Consultation",
        onClick: () => console.log("Consultation clicked"),
        icon: Clock
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumbs */}
      <Breadcrumbs items={seoData.breadcrumbs} />

      {/* Hero Section */}
      <Hero 
        badge={seoData.hero.badge}
        title={seoData.hero.title}
        subtitle={seoData.hero.subtitle}
        primaryButton={seoData.hero.primaryButton}
        secondaryButton={seoData.hero.secondaryButton}
        stats={seoData.hero.stats}
      />

      {/* Why Us Section */}
      <WhyUs 
        title={seoData.whyUs.title}
        subtitle={seoData.whyUs.subtitle}
        features={seoData.whyUs.features}
        stats={seoData.whyUs.stats}
      />

      {/* Client List Section */}
      <ClientList 
        title="SEO Success Stories"
        subtitle="Trusted by businesses worldwide to improve their search rankings"
        clients={seoData.clients}
      />

      {/* Video FAQ Section */}
      <VideoFAQ 
        title={seoData.videoFaq.title}
        subtitle={seoData.videoFaq.subtitle}
        videoId={seoData.videoFaq.videoId}
        videoTitle={seoData.videoFaq.videoTitle}
        features={seoData.videoFaq.features}
      />

      {/* Technologies Section */}
      <Technologies 
        title="SEO Tools & Technologies"
        subtitle="Industry-leading tools for comprehensive SEO analysis and optimization"
        technologies={seoData.technologies}
      />

      {/* Maintenance & Migration Section */}
      <MaintenanceMigration 
        title="SEO Maintenance & Migration"
        subtitle="Keep your SEO performance strong with ongoing optimization and seamless migrations."
        maintenance={seoData.maintenance}
        migration={seoData.migration}
      />

      {/* Testimonials Section */}
      <Testimonials 
        title="Client Success Stories"
        subtitle="Real results from our SEO campaigns"
        testimonials={seoData.testimonials}
      />

      {/* FAQ Section */}
      <FAQ 
        title="SEO Services FAQs"
        faqs={seoData.faqs}
      />

      {/* CTA Section */}
      <CTA 
        title={seoData.cta.title}
        titleHighlight={seoData.cta.titleHighlight}
        subtitle={seoData.cta.subtitle}
        primaryButton={seoData.cta.primaryButton}
        secondaryButton={seoData.cta.secondaryButton}
      />
    </div>
  );
};

export default SEOServicesPage;
