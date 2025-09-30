import React, { useState } from 'react';
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import { Laptop, PieChart, Shield, Award } from 'lucide-react';
import CaseStudyHero from '../../Elements/CaseStudy/CaseStudyHero';
import CaseStudyTabs from '../../Elements/CaseStudy/CaseStudyTabs';
import OverviewGrid from '../../Elements/CaseStudy/OverviewGrid';
import ChallengesGrid from '../../Elements/CaseStudy/ChallengesGrid';
import ResultsShowcase from '../../Elements/CaseStudy/ResultsShowcase';
import MediaShowcase from '../../Elements/CaseStudy/MediaShowcase';
import TechnologyGrid from '../../Elements/CaseStudy/TechnologyGrid';
import TestimonialSection from '../../Elements/CaseStudy/TestimonialSection';
import CTASection from '../../Elements/CaseStudy/CTASection';
import { Helmet } from "react-helmet";
import { Breadcrumbs } from '../../Sections';

function Case3() {
  const [activeTab, setActiveTab] = useState('overview');

  const overview = [
    { icon: <PieChart className="w-8 h-8" />, heading: 'Improved Efficiency', description: 'An IT company can help a consultancy services company improve its efficiency by automating routine tasks, streamlining workflows, and optimizing data management. This can free up staff time and reduce errors and delays.' },
    { icon: <Laptop className="w-8 h-8" />, heading: 'Competitive Advantage', description: 'Partnering with an IT company can give a consultancy services company a competitive advantage by enabling it to offer cutting-edge technology solutions and expertise to its clients.' },
    { icon: <Shield className="w-8 h-8" />, heading: 'Enhanced Data Security', description: 'With increasing concerns around data privacy and security, an IT company can help a consultancy services company implement robust cybersecurity measures to protect sensitive client information.' }
  ];

  const challenges = [
    { number: '01', heading: 'Increased Competition', description: 'The consultancy industry is highly competitive, and new players are entering the market all the time. Established consultancy services companies must continually innovate to differentiate themselves and stay ahead of the competition.' },
    { number: '02', heading: 'Client Acquisition and Retention', description: 'Consultancy services companies rely on a steady stream of clients to stay in business. Attracting new clients and retaining existing ones can be a challenge, particularly as clients become more selective in their choice of service providers.' },
    { number: '03', heading: 'Delivering High-Quality Services', description: 'Consultancy services companies must deliver high-quality services to their clients to retain their business and maintain their reputation. This requires hiring and retaining talented consultants, staying up-to-date with industry trends, and continuously improving services.' },
    { number: '04', heading: 'Managing Data and Security', description: 'Consultancy services companies handle a lot of sensitive data, and ensuring data security and compliance can be a challenge. This requires implementing robust security measures, staying up-to-date with changing regulations, and ensuring that staff members are trained on data handling and security best practices.' }
  ];

  const results = [
    { service: 'SEO', description: 'By optimizing the website for search engines, this website can improve its visibility on search engine results pages and attract more customers through organic search. This can be achieved by including relevant keywords in website content and meta tags, building backlinks, and creating high-quality content.' },
    { service: 'SMO', description: 'By actively promoting the website on social media platforms, it can increase its online presence & reach a larger audience. This can be achieved by regularly posting updates & engaging with customers on platforms such as Facebook, Instagram, and by running advertising campaigns.' },
    { service: 'PPC', description: 'PPC helps to generate targeted traffic to your website by placing your website\'s ads in front of people who are searching for the website related keywords. This helps to drive targeted traffic to your website, and increase visibility and leads.' }
  ];

  const seoImages = [
    require("./../../../images/sara/seo1.webp"),
    require("./../../../images/sara/seo2.webp"),
    require("./../../../images/sara/seo3.webp"),
    require("./../../../images/sara/seo4.webp")
  ];

  const technologies = [
    { name: 'PHP', category: 'Backend' },
    { name: 'HTML', category: 'Markup' },
    { name: 'CSS', category: 'Styles' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'SQL', category: 'Database' },
    { name: 'jQuery', category: 'Library' }
  ];

  return (
    <>
      <Helmet>
        <title>Case Study | Sara Consultancy</title>
        <meta name="description" content="Case Study | Sara Consultancy" />
        <meta name="keywords" content="Case Study | Sara Consultancy" />
        <link rel="canonical" href="https://www.shadowinfosystem.com/case-study-sara-consultancy" />
      </Helmet>
      <Header2 />
      <div className="min-h-screen bg-white">
        <Breadcrumbs 
          items={[
            { label: 'Home', path: '/', showIcon: true },
            { label: 'Case Study', path: '/case-study' },
            { label: 'Sara Consultancy', path: null, isCurrent: true }
          ]}
        />
        <CaseStudyHero
          badge="Case Study"
          title="Sara Consultancy"
          subtitle="Sara Consultancy"
          location="Canada, North America"
          category="International Consultancy"
          websiteUrl="https://saraconsultancy.com/"
          websiteLabel="www.saraconsultancy.com/"
          rightContent={(
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="grid grid-cols-2 gap-4 items-center">
                <img src={require("./../../../images/sara/mobile.webp")} alt="Sara Mobile" className="rounded-xl" />
                <img src={require("./../../../images/sara/desktop.webp")} alt="Sara Desktop" className="rounded-xl" />
              </div>
            </div>
          )}
        />

        {/* Introduction */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent mb-6">Introduction</h2>
            </div>
            <div className="prose prose-lg prose-slate max-w-none space-y-4">
              <p className="text-xl text-slate-600 leading-relaxed">
                Sara Consultancy is a business consultancy, led by Sara, who has worked across three continents, namely, North America, Asia, and Europe. With a master’s degree in Law and Ph.D. in Politics, she has more than 16 years of experience, in rebuilding and revitalizing businesses across the world.
              </p>
              <p className="text-xl text-slate-600 leading-relaxed">
                Prior to founding Sara Consultancy, she worked with numerous mega giants across the globe, as a Professor, Finance and Business Manager, Business Operations Head and Legal Consultant. Now, she has embarked on a journey to provide excellent business solutions to revamp failing businesses and provide support to startups and new businesses.
              </p>
            </div>
          </div>
        </section>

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

        {activeTab === 'overview' && (
          <OverviewGrid
            title="Overview"
            description="Partnering with technology unlocks efficiency, competitive advantage, and robust data security."
            items={overview}
          />
        )}

        {activeTab === 'challenges' && (
          <ChallengesGrid
            title="The Challenges"
            description="Key business challenges for consultancy services and how technology addresses them."
            items={challenges}
          />
        )}

        {activeTab === 'results' && (
          <ResultsShowcase
            title="Results"
            description={"After creating a website and implementing SEO, SMO, and PPC strategies, you can expect to see an increase in website traffic and visibility."}
            cards={results}
            summaryTitle="Campaign Impact"
            summaryText={"Strategic digital initiatives led to measurable gains in visibility, engagement, and lead generation."}
          />
        )}

        {activeTab === 'showcase' && (
          <MediaShowcase
            seoImages={seoImages}
            seoTitle="RESULTS ACHIEVED USING SEO"
            seoDescription="Snapshots from analytics and search performance improvements."
            metrics={[]}
            socialImage={require("./../../../images/sara/smo1.webp")}
            platformSummary={[
              { platform: 'Facebook', growth: '+160%', metric: 'Community Reach' },
              { platform: 'Instagram', growth: '+210%', metric: 'Engagement' },
              { platform: 'LinkedIn', growth: '+140%', metric: 'Professional Network' }
            ]}
          />
        )}

        {activeTab === 'technology' && (
          <TechnologyGrid
            title="Technology We Are Using"
            description="Tools and technologies behind the Sara Consultancy project."
            items={technologies}
          />
        )}

        <TestimonialSection
          title="Client Review"
          quote={"Your team clearly has a strong understanding of our target audience and has been able to effectively engage with them through creative and relevant content. The results of the campaign have exceeded our expectations and we’ve seen a significant increase in website traffic and engagement on our social media platforms. We appreciate your dedication and flexibility in working with us to achieve our goals."}
          authorName="Sara Malhotra"
          authorTitle="CEO, Sara Consultancy Services"
        />

        <CTASection
          title="Ready to Transform Your Digital Presence?"
          description={"Let’s discuss how we can help your consultancy achieve remarkable results with our comprehensive digital marketing strategies."}
        />
      </div>
      <Footer2 />
    </>
  );
}

export default Case3;
