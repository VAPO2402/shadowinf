import React, { useState } from 'react';
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import { Globe, Laptop, PieChart, Shield, Award } from 'lucide-react';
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

function Case2() {
  const [activeTab, setActiveTab] = useState('overview');

  const overview = [
    {
      icon: <PieChart className="w-8 h-8" />, 
      heading: "Data analysis and insights",
      description: "An IT company can help a school collect and analyze data on student performance, attendance, and behavior, which can provide valuable insights to teachers and administrators for improving student outcomes"
    },
    {
      icon: <Shield className="w-8 h-8" />, 
      heading: "Improved cybersecurity",
      description: "With the increasing reliance on technology in education, cybersecurity threats are also on the rise. Partnering with an IT company can ensure that a school's data and systems are secure from potential cyber attacks."
    },
    {
      icon: <Laptop className="w-8 h-8" />, 
      heading: "Improved educational technology",
      description: "An IT company can help a school implement and maintain the latest educational technology, such as smartboards, virtual learning, and online collaboration tools, which can enhance the learning experience for students"
    },
    {
      icon: <Globe className="w-8 h-8" />, 
      heading: "Streamlined administrative processes",
      description: "IT solutions can automate and streamline administrative tasks, such as attendance tracking, grade management, and scheduling, which can save time and reduce errors."
    }
  ];

  const challenges = [
    { number: '01', heading: 'Technology integration', description: 'Schools must keep up with the latest technology and integrate it into the curriculum, which can be challenging for teachers and administrators who may not be tech-savvy.' },
    { number: '02', heading: 'Assessment and testing', description: 'Schools must administer and analyze assessments and test scores to evaluate student progress and make decisions about curriculum and instruction.' },
    { number: '03', heading: 'Limited resources', description: 'Schools may have limited resources such as budget, technology, and staff, which can impact their ability to provide quality education and meet the needs of all students.' },
    { number: '04', heading: 'Digital Learning Solutions', description: 'With the rise of e-learning, an IT company can provide schools with a range of digital learning solutions, such as online course materials, interactive quizzes, and e-books. This will help schools to enhance the quality of education and provide students with a more engaging learning experience.' },
    { number: '05', heading: 'Student Management Systems', description: 'Schools can face challenges in managing large amounts of student data, such as attendance records, grades, and behavioral data. IT companies can provide student management systems that can help schools to store, organize and analyze student data more efficiently.' },
    { number: '06', heading: 'Security Solutions', description: 'Schools need to ensure the safety of their students and staff. IT companies can provide security solutions that can help schools to secure their campuses and protect their networks from cyber threats.' }
  ];

  const results = [
    { service: 'SEO', description: 'By optimizing the website for search engines, this website can improve its visibility on search engine results pages and attract more customers through organic search. This can be achieved by including relevant keywords in website content and meta tags, building backlinks, and creating high-quality content.' },
    { service: 'SMO', description: 'By actively promoting this website on social media platforms, it can increase its online presence and reach a larger audience. This can be achieved by regularly posting updates and engaging with customers on platforms such as Facebook, Instagram, and Twitter, and by running social media advertising campaigns.' },
    { service: 'PPC', description: 'PPC helps to generate targeted traffic to your website by placing your website\'s ads in front of people who are searching for the website related keywords. This helps to drive targeted traffic to your website, and increase visibility and leads.' }
  ];

  const seoImages = [
    require("./../../../images/stteresa/seo-1.webp"),
    require("./../../../images/stteresa/seo-2.webp"),
    require("./../../../images/stteresa/seo-3.webp"),
    require("./../../../images/stteresa/seo-4.webp"),
    require("./../../../images/stteresa/seo-5.webp"),
    require("./../../../images/stteresa/seo-6.webp")
  ];

  const technologies = [
    { name: 'Laravel', category: 'Backend' },
    { name: 'HTML', category: 'Markup' },
    { name: 'CSS', category: 'Styles' },
    { name: 'JavaScript', category: 'Frontend' },
    { name: 'SQL', category: 'Database' },
    { name: 'jQuery', category: 'Library' }
  ];

  return (
    <>
      <Helmet>
        <title>Case Study | St Teresa School</title>
        <meta name="description" content="Case Study | St Teresa School" />
        <meta name="keywords" content="Case Study | St Teresa School" />
        <link rel="canonical" href="https://www.shadowinfosystem.com/case-study-stteresa" />
      </Helmet>
      <Header2 />
      <div className="min-h-screen bg-white">
        <Breadcrumbs 
          items={[
            { label: 'Home', path: '/', showIcon: true },
            { label: 'Case Study', path: '/case-study' },
            { label: 'St Teresa', path: null, isCurrent: true }
          ]}
        />
        <CaseStudyHero
          badge="Case Study"
          title="St Teresa"
          subtitle="St Teresa School"
          location={"Shakti Khand-II, Indirapuram Ghaziabad-201014 (U.P) India"}
          category="International School"
          websiteUrl="https://stteresaschool.in"
          websiteLabel="www.stteresaschool.in"
          rightContent={(
            <div className="bg-white rounded-3xl shadow-2xl p-8">
              <div className="grid grid-cols-2 gap-4 items-center">
                <img src={require("./../../../images/stteresa/stteresa-mob.webp")} alt="St Teresa Mobile" className="rounded-xl" />
                <img src={require("./../../../images/stteresa/stteresa-pc.webp")} alt="St Teresa Desktop" className="rounded-xl" />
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
            <div className="prose prose-lg prose-slate max-w-none">
              <p className="text-xl text-slate-600 leading-relaxed">
                St. Teresa School is an English Medium co-educational and C.B.S.E. affiliated institution. It is managed by Boman charitable trust, a society consisting of educationists, philanthropists and eminent personalities. It aims at developing mental and physical development of each child. It is our commitment to turn out from the portals of St. Teresa School, well balanced, integrated personalities, with an amalgamation of the east and the west. The school intends to set optimism in its students so that they learn & acquire the positive traits of life as how to learn, anywhere, anytime thus enriching their skills continuously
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
            description="Partnering with an IT company can provide several advantages for a school, including:"
            items={overview}
          />
        )}

        {activeTab === 'challenges' && (
          <ChallengesGrid
            title="Challenges & Solutions"
            description="Key operational and educational challenges and how technology addresses them."
            items={challenges}
          />
        )}

        {activeTab === 'results' && (
          <ResultsShowcase
            title="Results"
            description={"After creating a website and implementing SEO, SMO, and PPC strategies, you can expect to see an increase in website traffic and visibility."}
            cards={results}
            summaryTitle="Campaign Impact"
            summaryText={"Strategic digital initiatives led to measurable gains in visibility, engagement, and lead generation for the school."}
          />
        )}

        {activeTab === 'showcase' && (
          <MediaShowcase
            seoImages={seoImages}
            seoTitle="RESULTS ACHIEVED USING SEO"
            seoDescription="Snapshots from analytics and search performance improvements."
            metrics={[]}
            socialImage={require("./../../../images/stteresa/smo-1.webp")}
            platformSummary={[
              { platform: 'Facebook', growth: '+180%', metric: 'Community Reach' },
              { platform: 'Instagram', growth: '+220%', metric: 'Engagement' },
              { platform: 'LinkedIn', growth: '+150%', metric: 'Professional Network' }
            ]}
          />
        )}

        {activeTab === 'technology' && (
          <TechnologyGrid
            title="Technology We Are Using"
            description="Tools and technologies behind the St Teresa School project."
            items={technologies}
          />
        )}

        <TestimonialSection
          title="Client's Review"
          quote={"Your team clearly has a strong understanding of our target audience and has been able to effectively engage with them through creative and relevant content. The results of the campaign have exceeded our expectations and we’ve seen a significant increase in website traffic and engagement on our social media platforms. We appreciate your dedication and flexibility in working with us to achieve our goals."}
          authorName="Renu Shrivastava"
          authorTitle="Principal, St. Teresa School"
        />

        <CTASection
          title="Ready to Transform Your Digital Presence?"
          description={"Let’s discuss how we can help your institution achieve remarkable results with our comprehensive digital marketing strategies."}
        />
      </div>
      <Footer2 />
    </>
  );
}

export default Case2;
