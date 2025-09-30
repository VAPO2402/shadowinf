import React, { useState } from 'react';
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import { 
  Globe, 
  Link, 
  Laptop, 
  PieChart, 
  Star, 
  CheckCircle, 
  TrendingUp, 
  Users, 
  Award,
  ChevronRight,
  ExternalLink,
  MapPin,
  Mail
} from 'lucide-react';
import CaseStudyHero from '../../Elements/CaseStudy/CaseStudyHero';
import CaseStudyTabs from '../../Elements/CaseStudy/CaseStudyTabs';
import OverviewGrid from '../../Elements/CaseStudy/OverviewGrid';
import ChallengesGrid from '../../Elements/CaseStudy/ChallengesGrid';
import ResultsShowcase from '../../Elements/CaseStudy/ResultsShowcase';
import MediaShowcase from '../../Elements/CaseStudy/MediaShowcase';
import TechnologyGrid from '../../Elements/CaseStudy/TechnologyGrid';
import TestimonialSection from '../../Elements/CaseStudy/TestimonialSection';
import CTASection from '../../Elements/CaseStudy/CTASection';
import { Breadcrumbs } from '../../Sections';

const CaseStudyPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Data arrays
  const overview = [
    {
      icon: <Globe className="w-8 h-8" />,
      heading: "Optimize website structure and content",
      description: "Make sure the radiology service provider's website is easy to navigate, loads quickly, and has a responsive design. Also, optimize the website content with relevant keywords, meta tags, and descriptions."
    },
    {
      icon: <Link className="w-8 h-8" />,
      heading: "Build quality backlinks",
      description: "Quality backlinks from reputable websites can boost the radiology service provider's website authority and visibility on search engines. You can achieve this by creating high-quality, informative, and shareable content that people will want to link to."
    },
    {
      icon: <Laptop className="w-8 h-8" />,
      heading: "Monitor online reviews",
      description: "Encourage customers to leave positive reviews on relevant sites. Address negative feedback promptly and professionally to maintain a reputation. Customer feedback shapes reputation, and we're committed to ensuring your experience is positive every step of the way."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      heading: "Leverage social media",
      description: "Social media platforms can be a powerful tool for promoting the radiology service provider's business and engaging with customers. Create and manage social media profiles for the radiology service provider on popular platforms such as Facebook, Twitter, and LinkedIn, and post regular updates and engaging content."
    },
    {
      icon: <PieChart className="w-8 h-8" />,
      heading: "Conduct a keyword analysis",
      description: "Start by researching the keywords that are most relevant to the radiology service provider's business. This can help you identify which terms potential customers are using to search for these services online. Use this information to optimize the provider's website, blog posts, and other digital content for these keywords."
    }
  ];

  const challenges = [
    {
      number: "01",
      heading: "Limited Visibility",
      description: "Radiology global services may struggle to achieve visibility in search results due to the high competition in the healthcare industry. One solution is to optimize the website's content, including keywords and meta descriptions, to rank higher in search engine results."
    },
    {
      number: "02", 
      heading: "Complex Terminology",
      description: "Radiology terminology can be complex and technical, making it difficult for patients to understand. A solution is to create user-friendly content, including infographics and videos, that explains medical terms in simple language."
    },
    {
      number: "03",
      heading: "Reputation Management", 
      description: "Radiology global services need to maintain a positive reputation to attract patients. A solution is to monitor online reviews and address negative feedback promptly and professionally."
    },
    {
      number: "04",
      heading: "Compliance ",
      description: "Radiology global services need to adhere to healthcare regulations, which can restrict the use of certain marketing tactics. A solution is to work with a digital marketing agency that specializes in healthcare marketing and understands compliance requirements."
    },
    {
      number: "05",
      heading: "Patient Privacy",
      description: "Radiology global services need to protect patient privacy when using digital marketing and SEO. A solution is to ensure that the website is secure and that patient information is encrypted."
    },
    {
      number: "06",
      heading: "Mobile Optimization",
      description: "Radiology global services need to optimize their website for mobile devices to reach patients who use smartphones and tablets. A solution is to use a responsive design that adjusts the website layout based on the user's device."
    }
  ];

  const results = [
    {
      service: "SEO",
      description: "By optimizing the website for search engines, this website can improve its visibility on search engine results pages and attract more customers through organic search. This can be achieved by including relevant keywords in website content and meta tags, building backlinks, and creating high-quality content.",
      metrics: { increase: "180%", metric: "Organic Traffic" }
    },
    {
      service: "SMO", 
      description: "By actively promoting the website on social media platforms, it can increase its online presence & reach a larger audience. This can be achieved by regularly posting updates & engaging with customers on platforms such as Facebook, Instagram, and by running advertising campaigns.",
      metrics: { increase: "250%", metric: "Social Engagement" }
    },
    {
      service: "PPC",
      description: "PPC helps to generate targeted traffic to your website by placing your website's ads in front of people who are searching for the website related keywords. This helps to drive targeted traffic to your website, and increase visibility and leads.",
      metrics: { increase: "320%", metric: "Lead Generation" }
    }
  ];

  const seoImages = [
    require("./../../../images/solution/v-seo1.webp"),
    require("./../../../images/solution/v-seo2.webp"),
    require("./../../../images/solution/v-seo3.webp"),
    require("./../../../images/solution/v-seo4.webp")
  ];

  const technologies = [
    { name: "WordPress", category: "CMS" },
    { name: "Elementor", category: "Page Builder" },
    { name: "PHP", category: "Backend" },
    { name: "JavaScript", category: "Frontend" },
    { name: "MySQL", category: "Database" },
    { name: "jQuery", category: "Library" }
  ];

  return (
    <>
      <Header2 />
      <div className="min-h-screen bg-white">
      <Breadcrumbs 
        items={[
          { label: 'Home', path: '/', showIcon: true },
          { label: 'Case Study', path: '/case-study' },
          { label: 'Vital UK', path: null, isCurrent: true }
        ]}
      />
      {/* Hero Section */}
      <CaseStudyHero
        badge="Case Study"
        title="Vital UK"
        subtitle="Vital Radiology Services"
        location="Kylna Business Centre, Wood Lane End, Hemel Hempstead, Hertfordshire, HP2 4BF, UK"
        category="Global Radiology Services"
        websiteUrl="https://www.vitalrad.co.uk/"
        websiteLabel="www.vitalrad.co.uk"
        socialLinks={[
          { type: 'linkedin', href: 'https://www.linkedin.com/company/vital-radiology-services/' },
          { type: 'facebook', href: 'https://www.facebook.com/VitalRadiologyServices/' },
          { type: 'twitter', href: 'https://twitter.com/vitalradiology' },
          { type: 'youtube', href: 'https://www.youtube.com/@vitalradiologyservices' },
          { type: 'website', href: 'https://www.vitalrad.co.uk/', label: 'Website' }
        ]}
        ctaButtons={[
          { label: 'Visit Website', href: 'https://www.vitalrad.co.uk/', newTab: true },
          { label: 'Contact Us', href: '/contact-us', variant: 'secondary' }
        ]}
        rightContent={(
          <div className="relative">
            <div className="group rounded-2xl overflow-hidden shadow-2xl transform -rotate-1 scale-105 lg:scale-115 md:-mr-4 lg:-mr-8 xl:-mr-10 origin-center transition-transform duration-300 hover:scale-110 hover:shadow-[0_20px_45px_-10px_rgba(13,148,136,0.3)]">
              <img
                src={require("./../../../images/new/vital_desktop_banner.webp")}
                alt="Vital UK website preview"
                className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-tr from-teal-500/5 to-slate-700/5"></div>
            </div>
          </div>
        )}
      />

      {/* Introduction */}
      <section className="pt-12 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-4">
              Introduction
            </h2>
            <p className="text-xl text-slate-600 max-w-5xl mx-auto leading-relaxed">
              Vital Radiology delivers consultant‑led subspecialty reporting and diagnostics with reliable, technology‑driven workflows for providers across the UK, India, UAE, Africa and beyond. Our teams combine deep clinical expertise with robust processes to ensure timely, accurate reports that integrate seamlessly into provider workflows.
            </p>
            <p className="mt-4 text-xl text-slate-600 max-w-5xl mx-auto leading-relaxed">
              From urgent teleradiology support to routine subspecialty reads, we focus on quality, speed, and compliance—helping partners scale capacity while maintaining consistent standards of care.
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <CaseStudyTabs
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'challenges', label: 'Challenges' },
          { id: 'results', label: 'Results' },
          { id: 'showcase', label: 'Media Showcase' },
          { id: 'technology', label: 'Technology' }
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Overview Section */}
      {activeTab === 'overview' && (
        <OverviewGrid
          title="Strategic Overview"
          description={
            'Comprehensive digital marketing approach combining SEO, SMO, and targeted strategies to enhance online presence for radiology services.'
          }
          items={overview}
        />
      )}

      {/* Challenges Section */}
      {activeTab === 'challenges' && (
        <ChallengesGrid
          title="Challenges & Solutions"
          description="Navigating complex healthcare marketing requirements while delivering exceptional results."
          items={challenges}
        />
      )}

      {/* Results Section */}
      {activeTab === 'results' && (
        <ResultsShowcase
          title="Remarkable Results"
          description="Measurable improvements across all digital marketing channels delivering exceptional ROI."
          cards={results}
          summaryTitle="Campaign Impact"
          summaryText={
            'The comprehensive digital marketing strategy resulted in significant improvements across all key metrics, establishing Vital Radiology as a leading digital presence in the healthcare sector.'
          }
        />
      )}

      {/* Media Showcase Section */}
      {activeTab === 'showcase' && (
        <MediaShowcase
          seoImages={seoImages}
          seoTitle="SEO Results Achieved"
          seoDescription="Visual proof of our comprehensive SEO strategy implementation and remarkable performance improvements."
          metrics={[
            { value: '85%', label: 'Keyword Rankings Improved' },
            { value: '67%', label: 'Page Load Speed Increase' },
            { value: '92%', label: 'Mobile Optimization Score' }
          ]}
          socialImage={require("./../../../images/vital-uk-linkedin.png")}
          platformSummary={[
            { platform: 'LinkedIn', growth: '+250%', metric: 'Professional Engagement' },
            { platform: 'Facebook', growth: '+180%', metric: 'Community Reach' },
            { platform: 'Twitter', growth: '+320%', metric: 'Industry Conversations' }
          ]}
        />
      )}

      {/* Technology Section */}
      {activeTab === 'technology' && (
        <TechnologyGrid
          title="Technology Stack"
          description="Cutting-edge technologies and tools used to deliver exceptional digital solutions."
          items={technologies}
        />
      )}

      {/* Client Review Section */}
      <TestimonialSection
        title="Client Testimonial"
        quote={
          'Your team clearly has a strong understanding of our target audience and has been able to effectively engage with them through creative and relevant content. The results of the campaign have exceeded our expectations and we\'ve seen a significant increase in website traffic and engagement on our social media platforms. We appreciate your dedication and flexibility in working with us to achieve our goals.'
        }
        authorName="Dr. Arun Chauhan"
        authorTitle="Founder & CEO, Vital Radiology Services"
      />

      {/* CTA Section */}
      <CTASection
        title="Ready to Transform Your Digital Presence?"
        description={
          'Let\'s discuss how we can help your business achieve similar remarkable results with our comprehensive digital marketing strategies.'
        }
      />
      </div>
      <Footer2 />
    </>
  );
};

export default CaseStudyPage;