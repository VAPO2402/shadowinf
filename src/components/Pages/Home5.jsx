import React from "react";
import Header2 from "./../Common/Header2";
import Footer2 from "./../Common/Footer2";
import { Helmet } from "react-helmet";
import { NavLink } from "react-router-dom";
import CountUp from "react-countup";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import TypeDesign from "./../Elements/TypeDesign";
// Styles
import "../../assets/css/responsive.css";
import "../../assets/css/shared-styles.css";
import { ArrowRight, CheckCircle, Star, Users, Award, Zap, Globe, TrendingUp } from 'lucide-react';

// Inlined components from Elements/Home and Elements
const WebBanner = () => {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-teal-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-slate-900 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-700"></div>
        <div className="absolute bottom-20 left-1/2 w-80 h-80 bg-teal-600 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/5 to-transparent">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23226b6d' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-12 items-center min-h-[80vh]">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Trust Badge */}
            <div className="flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-sm border border-slate-200 w-fit">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-600 to-teal-700 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium" style={{ color: '#226b6d' }}>
                  Trusted by 500+ Businesses
                </span>
              </div>
              <div className="flex -space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-6">
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">
                  Accelerate
                </span>
                <br />
                <span className="bg-gradient-to-r from-slate-900 to-teal-600 bg-clip-text text-transparent">
                  Your Business
                </span>
                <br />
                <span className="text-4xl lg:text-5xl font-medium text-slate-600">
                  Technology That Drives Success
                </span>
              </h1>

              <p className="text-xl leading-relaxed max-w-2xl text-slate-600">
                Unlocking New Horizons with Next-Gen IT Solutions That Turn Technology Into Your Business's Greatest Asset for Growth and Innovation
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="group relative px-8 py-4 bg-[#226b6d] text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-4"
                style={{ focusRingColor: '#e6f4f6' }}
              >
                <span className="flex items-center gap-3">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>

              <button className="group px-8 py-4 border-2 rounded-xl font-semibold text-lg transition-all duration-300 hover:bg-[#f0f9ff] focus:outline-none focus:ring-4"
                style={{ 
                  borderColor: '#226b6d', 
                  color: '#226b6d',
                  focusRingColor: '#e6f4f6'
                }}
              >
                Watch Demo
              </button>
            </div>

            {/* Partner Logos */}
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                Trusted Partners & Certifications
              </p>
              <div className="flex flex-wrap items-center gap-8 opacity-60 hover:opacity-80 transition-opacity">
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="w-20 h-8 bg-gradient-to-r from-blue-600 to-red-600 rounded flex items-center justify-center text-white text-xs font-bold">
                    GOOGLE
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="w-20 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded flex items-center justify-center text-white text-xs font-bold">
                    AWS
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="w-20 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded flex items-center justify-center text-white text-xs font-bold">
                    META
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="w-20 h-8 bg-gradient-to-r from-green-600 to-orange-500 rounded flex items-center justify-center text-white text-xs font-bold">
                    GOI
                  </div>
                </div>
                <div className="bg-white p-3 rounded-lg shadow-sm border border-slate-200">
                  <div className="w-20 h-8 bg-gradient-to-r from-slate-600 to-slate-700 rounded flex items-center justify-center text-white text-xs font-bold">
                    ISO
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Stats Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {/* Stats Card 1 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                    <Users className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-slate-900">500+</div>
                  <div className="text-sm text-slate-600">Happy Clients</div>
                </div>
              </div>

              {/* Stats Card 2 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-slate-900">98%</div>
                  <div className="text-sm text-slate-600">Success Rate</div>
                </div>
              </div>

              {/* Stats Card 3 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-slate-900">50+</div>
                  <div className="text-sm text-slate-600">Projects</div>
                </div>
              </div>

              {/* Stats Card 4 */}
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 hover:shadow-2xl transition-all duration-300 hover:scale-105">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl font-bold text-slate-900">15+</div>
                  <div className="text-sm text-slate-600">Countries</div>
                </div>
              </div>
            </div>

            {/* Feature Highlight */}
            <div className="bg-gradient-to-r from-white to-slate-50 rounded-2xl p-8 shadow-xl border border-slate-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Growing Fast</h3>
                  <p className="text-slate-600">200% YoY Growth</p>
                </div>
              </div>
              <div className="space-y-3">
                {[
                  'AI-Powered Solutions',
                  'Cloud Infrastructure',
                  '24/7 Support'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: '#226b6d' }}>
                      <CheckCircle className="w-3 h-3 text-white" />
                    </div>
                    <span className="text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-20 h-20 bg-gradient-to-r from-teal-600 to-teal-700 rounded-full opacity-10 animate-bounce"></div>
      <div className="absolute bottom-32 left-20 w-16 h-16 bg-gradient-to-r from-slate-900 to-slate-800 rounded-full opacity-10 animate-pulse"></div>
    </div>
  );
};

const AboutNumber = () => {
  return (
    <>
      <div className="section-full container-fluid bacg-ser">
        <div className="section-content">
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12  bg-cover bg-no-repeat ">
              <div className="sx-left-part mobile-page-padding">
                <div className="section-head ggggg">
                  <div className="sx-separator-outer separator-center">
                    <div className="">
                      <h2 className="ert678">Our Strength in Numbers!</h2>
                      <p>Trusted by clients, proven by projects, and driven by purpose, every achievement, award, and CSR effort shapes our identity and strengthens the legacy we’re building</p>
                    </div>
                  </div>
                </div>
                <div className="counter-blocks">
                  <div className="sx-count  text-black sx-icon-box-wraper bg-repeat number-back servdert-oCENJOWS IOS APP LAUNCHING- DRDO BHAWANne1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={15} duration={5} />+</span></h3>
                    <p className="m-tb0">Years Of Experience</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={1500} duration={5} />+</span></h3>
                    <p className="m-tb0">Customers and Counting</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={4000} duration={5} />+</span></h3>
                    <p className="m-tb0">Projects Delivered</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={16} duration={5} />+</span></h3>
                    <p className="m-tb0">Excellence Awards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AboutNumber1 = () => {
  return (
    <>
      <div className="section-full container-fluid bacg-ser">
        <div className="section-content">
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12  bg-cover bg-no-repeat ">
              <div className="sx-left-part mobile-page-padding">
                <div className="counter-blocks">
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={100} duration={5} />+</span></h3>
                    <p className="m-tb0">Achievements & Proud Moments</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={75} duration={5} />+</span></h3>
                    <p className="m-tb0">CSR Activities</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={30} duration={5} />+</span></h3>
                    <p className="m-tb0">Govt. of India's Projects</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={1} duration={5} />Cr+</span></h3>
                    <p className="m-tb0">Clients Add Speed Manage on Google & Social Media</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const AboutNumber2 = () => {
  return (
    <>
      <div className="section-full container-fluid bacg-ser">
        <div className="section-content">
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12  bg-cover bg-no-repeat ">
              <div className="sx-left-part part mobile-page-padding">
                <div className="counter-blocks">
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={2000} duration={5} />+</span></h3>
                    <p className="m-tb0">Businesses Transfomed Digitally</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={10000} duration={5} />+</span></h3>
                    <p className="m-tb0">SEO Keyword Ranking on Google First Page</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={55} duration={5} />+</span></h3>
                    <p className="m-tb0">Nature of Business Serving</p>
                  </div>
                  <div className="sx-count text-black sx-icon-box-wraper bg-repeat number-back servdert-one1">
                    <h3 className="st-count-number ert678 text-left"><span className="counter"><CountUp end={15} duration={1} />+</span></h3>
                    <p className="m-tb0">Serving Clients Across Countries</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Services = () => {
  return (
    <>
      <div className="section-full mobile-page-padding p-t80 p-b50 ertyu45 fscs1213098">
        <div className="container">
          <div className="">
            <div className="sx-separator-outer text-center">
              <div className="color-change bg-moving bg-repeat-x">
                <h2 className="wfgrbwe ert678 mb-3">Our Services</h2>
                <p>We provide innovative IT solutions to help businesses grow<br/>secure data, and maximize their online presence.</p>
              </div>
            </div>
          </div>
          <div className="section-content">
            <div className="row">
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/11.png")} alt=""/>
                        <h4 className="post-title">Website Design & Development</h4>
                      </div>
                      <NavLink to={"/web-applications"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/professional_analytical_seo_optimization_business_target.png")} alt=""/>
                        <h4 className="post-title">Search Engine Optimization</h4>
                      </div>
                      <NavLink to={"/search-engine-optimization"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/programming-language-web-developers.png")} alt=""/>
                        <h4 className="post-title">Website Development</h4>
                      </div>
                      <NavLink to={"/website-development"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/5.png")} alt=""/>
                        <h4 className="post-title">Digital Marketing</h4>
                      </div>
                      <NavLink to={"/social-media-optimization"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/vector-isometric-concept.png")} alt=""/>
                        <h4 className="post-title">eCommerce Development</h4>
                      </div>
                      <NavLink to={"/e-Commerce-website-development"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/12.png")} alt=""/>
                        <h4 className="post-title">Pay Per Click (PPC)</h4>
                      </div>
                      <NavLink to={"/pay-per-click"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/15.png")} alt=""/>
                        <h4 className="post-title">Website Maintenance</h4>
                      </div>
                      <NavLink to={"/website-maintenance-services"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/9.png")} alt=""/>
                        <h4 className="post-title">Informatica</h4>
                      </div>
                      <NavLink to={"/informatica"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/8.png")} alt=""/>
                        <h4 className="post-title">Managed Cloud Services</h4>
                      </div>
                      <NavLink to={"/managed-cloud-services"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                <div className="blog-post blog-lg date-style-3 block-shadow ">
                  <div className="sx-post-info bg-white servdert-one1">
                    <div className="WhyChooseShadow">
                      <div className="fladka">
                        <img src={require("./../../images/locationpagesimages/cloud_server_digital_transformation_security.png")} alt=""/>
                        <h4 className="post-title">Cyber Security Consulting</h4>
                      </div>
                      <NavLink to={"/cyber-security-consulting"} rel="bookmark" className=""><svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></NavLink>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hilite-title text-left p-l50 text-uppercase"><strong>Services</strong></div>
      </div>
    </>
  );
};

const Industry = () => {
  const achievements1 = [
    { title: "Healthcare ", image: require("./../../images/client-logo/medical-check.png") },
    { title: "Manufacturing", image: require("./../../images/client-logo/factory.png") },
    { title: "Retail", image: require("./../../images/client-logo/checklist.png") },
    { title: "Government", image: require("./../../images/client-logo/government-building.png") }
  ];
  const achievements2 = [
    { title: "News ", image: require("./../../images/client-logo/journalism.png") },
    { title: "Real Estate", image: require("./../../images/client-logo/house.png") },
    { title: "Electronics", image: require("./../../images/client-logo/gadgets.png") },
    { title: "Green Energy", image: require("./../../images/client-logo/energy-saving.png") }
  ];
  const achievements3 = [
    { title: "Travel", image: require("./../../images/client-logo/airplane.png") },
    { title: "Education", image: require("./../../images/client-logo/mortarboard.png") },
    { title: "Finance", image: require("./../../images/client-logo/asset-management.png") },
    { title: "Automobile", image: require("./../../images/client-logo/electric-car.png") }
  ];
  const achievements4 = [
    { title: "Consultancy", image: require("./../../images/client-logo/recruitment-human.png") },
    { title: "Entertainment", image: require("./../../images/client-logo/popcorn.png") },
    { title: "Logistics", image: require("./../../images/client-logo/distribution.png") },
    { title: "Hospitality", image: require("./../../images/client-logo/hospitality.png") }
  ];
  return (
    <>
      <div className="section-full p-t80  bg-no-repeat bg-bottom-center dvfq099-mhh mobile-page-padding fscs1213098 bacg-ser">
        <div className="container">
          <div className="section-content ">
            <div className="row">
              <div className="col-md-5">
                <div className="mnbv34">
                  <div className="sx-separator-outer separator-left cd0987 ">
                    <div className="">
                      <h2 className="ert678">Driving Success in Every Sector We Touch</h2>
                      <p>We are a versatile IT company offering a wide spectrum of business services tailored to meet the evolving needs of modern enterprises. From cutting-edge web development and digital marketing to advanced branding, SEO, and lead generation strategies, we empower businesses to thrive in today’s competitive world.</p>
                    </div>
                    <div className="mb-3"><TypeDesign /></div>
                  </div>
                </div>
              </div>
              <div className="col-md-7">
                <div className="row">
                  <div className="col-xl-3 col-lg-3 col-md-6 col-6 m-b30">
                    {achievements1.map((item, index) => (
                      <div className="sx-box our-story" key={index}>
                        <div className="tret">
                          <img src={item.image} alt="industry" />
                          <h5>{item.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="col-xl-3 col-lg-3 col-md-6 col-6 m-b30 asfw6575">
                    {achievements2.map((item, index) => (
                      <div className="sx-box our-story sfwdw" key={index}>
                        <div className="tret">
                          <img src={item.image} alt="industry" />
                          <h5>{item.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="col-xl-3 col-lg-3 col-md-6 col-6 m-b30">
                    {achievements3.map((item, index) => (
                      <div className="sx-box our-story" key={index}>
                        <div className="tret">
                          <img src={item.image} alt="industry" />
                          <h5>{item.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="col-xl-3 col-lg-3 col-md-6 col-6 m-b30 asfw6575">
                    {achievements4.map((item, index) => (
                      <div className="sx-box our-story" key={index}>
                        <div className="tret">
                          <img src={item.image} alt="industry" />
                          <h5>{item.title}</h5>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Customers = () => {
  const clientele = [
    { id: 1, image: require("./../../images/client/new/vital.jpg"), items: ["UK", "SGP", "IND"] },
    { id: 2, image: require("./../../images/client/new/sara.jpg"), items: ["Canada"] },
    { id: 3, image: require("./../../images/client/new/seashore_pipes.jpg"), items: ["Qatar"] },
    { id: 4, image: require("./../../images/client/new/indian_army.jpg"), items: ["Govt. of India"] },
    { id: 5, image: require("./../../images/client/new/drdo.jpg"), items: ["Govt. of India"] },
    { id: 6, image: require("./../../images/client/new/imr.jpg"), items: ["Govt. of India"] },
    { id: 7, image: require("./../../images/client/new/cenjows.jpg"), items: ["Govt. of India"] },
    { id: 8, image: require("./../../images/client/new/dipm.jpg"), items: ["Govt. of India"] },
    { id: 9, image: require("./../../images/client/new/gctc.jpg"), items: ["Govt. of India"] },
    { id: 10, image: require("./../../images/client/new/ssr.jpg"), items: ["USA"] },
    { id: 11, image: require("./../../images/client/new/dunex.jpg"), items: ["IND", "USA", "UK", "MENA"] },
    { id: 12, image: require("./../../images/client/new/sonali_ahuja.jpg"), items: ["USA"] }
  ];
  return (
    <>
      <div className="section-full inner-page-padding p-b50 p-t80 ">
        <div className="container-fluid">
          <div className="section-content">
            <div className="container">
              <div className="section-head">
                <div className="sx-separator-outer separator-center">
                  <div className="ertyui">
                    <h2 className="ert678 mb__15">Loved By 1500+ Customers All Over The World</h2>
                    <p className="mb__0">Our greatest asset is our customers and clients satisfaction!</p>
                  </div>
                </div>
              </div>
              <div className="work-carousel-outer mb__30">
                <div className="row">
                  {clientele.map((item) => (
                    <div className="col-lg-2 col-md-3 col-sm-4 col-6 mb__20" key={`item-${item.id}`}>
                      <ul className="cl_container">
                        <div className="client_logo_img_box">
                          <div className="client_logo_img">
                            <img src={item.image} alt="client-logo" />
                          </div>
                        </div>
                        <div className="client_logo_title_container">
                          {item.items.map((country, index) => (
                            <li key={`country-${index}`}>{country}</li>
                          ))}
                        </div>
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-center">
                <button className="darksoul-hover-fill-button2  sdfhgjmhjhmgnhfgdfsdgfhbd text-center" type="button" aria-label="view more clients">
                  <div className="color-fill-2"></div>
                  <NavLink to="/clientele" className="bottt1">
                    <span>View More <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></span>
                  </NavLink>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const Awards = () => {
  const testimonials2 = [
    { videoURL: "https://www.youtube.com/embed/ERaS2i1KU-U?si=-pQsFMj4nOfBg7Qs" },
    { videoURL: "https://www.youtube.com/embed/8Ld0UbBMY_8?si=uXDlri0cE_NgBtYV" },
    { videoURL: "https://www.youtube.com/embed/L4U6JrXcIiM?si=pOWVOfVxFfrhd0E3" },
    { videoURL: "https://www.youtube.com/embed/w8UlYBmw3io?si=y3Kd9b23EWyEhngB" },
    { videoURL: "https://www.youtube.com/embed/WEDppj4Msy4?si=WB7IwqXzPGe-KAdu" },
    { videoURL: "https://www.youtube.com/embed/_M77TrRyDwM?si=3nLv5I9R4ObF1yxy" },
    { videoURL: "https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fshadowinfosystemlimited%2Fvideos%2F179731614972916%2F&show_text=false&width=560&t=0" },
    { image: require("./../../images/award/award4-1.png") },
    { image: require("./../../images/award/award1-1.png") },
    { image: require("./../../images/award/award2-2.png") },
    { image: require("./../../images/award/award3-2.png") },
    { image: require("./../../images/award/award5-5.webp") },
    { image: require("./../../images/myachieve/2.webp") },
    { image: require("./../../images/myachieve/10.webp") },
    { image: require("./../../images/myachieve/imr2.webp") },
    { image: require("./../../images/myachieve/imr5.webp") },
    { image: require("./../../images/myachieve/cnj2.webp") },
    { image: require("./../../images/myachieve/cnj3.webp") },
    { image: require("./../../images/myachieve/dipm1.webp") },
    { image: require("./../../images/myachieve/dipm2.webp") },
    { image: require("./../../images/myachieve/dipm3.webp") },
    { image: require("./../../images/myachieve/dipm5.webp") },
    { image: require("./../../images/gctc4/2.webp") },
    { image: require("./../../images/gctc4/4.webp") },
    { image: require("./../../images/brics_jumm/10.jpg") },
    { image: require("./../../images/brics_jumm/11.jpg") },
    { image: require("./../../images/brics_jumm/12.jpg") },
    { image: require("./../../images/brics_jumm/13.jpg") },
    { image: require("./../../images/brics_jumm/14.jpg") },
    { image: require("./../../images/brics_jumm/15.jpg") },
    { image: require("./../../images/brics_b/6.jpg") },
    { image: require("./../../images/brics_b/7.jpeg") },
    { image: require("./../../images/brics_b/8.jpeg") },
    { image: require("./../../images/brics_b/9.jpg") },
    { image: require("./../../images/brics_b/10.jpg") }
  ];
  const videoOptions = {
    loop: true,
    autoplay: false,
    margin: 30,
    autoplayTimeout: 6000,
    nav: true,
    dots: false,
    navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    responsive: { 400: { items: 1 }, 540: { items: 1 }, 768: { items: 2 }, 991: { items: 4 }, 1350: { items: 4 } }
  };
  const imageOptions = { ...videoOptions };
  return (
    <>
      <section className="mobile-page-padding h2tage ptb_40 bg-repeat bacg-ser">
        <div className="text-center">
          <h2 className="ert678">Achievements & Awards</h2>
          <span>Our journey turns goals into remarkable achievements & awards</span>
        </div>
        <div className="container">
          <div className="row align-items-start g-4 mb__30">
            <div className="col-xl-12 col-lg-12 col-md-12">
              <OwlCarousel className="owl-carousel testimonial-home-two owl-btn-vertical-center" {...videoOptions}>
                {testimonials2.filter((i) => i.videoURL).map((item, index) => (
                  <div className="item" key={index}>
                    <div className="hover-animation-1 bg-gray">
                      <div className="testimonial-detail clearfix">
                        <div className="scale-in-center dfgh34235">
                          <iframe className="video-frame" title="Making your vision" width="100%" src={item.videoURL} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
            <div className="col-xl-12 col-lg-12 col-md-12">
              <OwlCarousel className="owl-carousel testimonial-home-two owl-btn-vertical-center" {...imageOptions}>
                {testimonials2.filter((i) => i.image).map((item, index) => (
                  <div className="item" key={index}>
                    <div className="hover-animation-1 bg-gray">
                      <div className="testimonial-detail clearfix">
                        <div className="scale-in-center dfgh34235">
                          <img src={item.image} alt="" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </OwlCarousel>
            </div>
          </div>
        </div>
        <button className="darksoul-hover-fill-button2 darksoul-hover-fill-button2" aria-label="View More" type="button">
          <div className="color-fill-2 new_one_animation5"></div>
          <a href="achievements" target="_blank" className=""><span>View More <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></span></a>
        </button>
      </section>
    </>
  );
};

const Awards1 = () => {
  const testimonials2 = [
    { image: require("./../../images/csr/national_unity_day_celebration.webp"), membername: " National Unity Day Celebration", URL: "https://www.facebook.com/media/set/?set=a.497209299093945&type=3" },
    { image: require("./../../images/csr/csr_img_3.webp"), membername: " शिक्षा आपके जीवन के सारे दुखों को खत्म करने का सामर्थ्य होता हैं", URL: "https://www.facebook.com/media/set/?set=a.2735068943245902&type=3" },
    { image: require("./../../images/csr/csr_img_4.webp"), membername: " आओ बनाये सबकी दीपावली खास...!", URL: "https://www.facebook.com/media/set/?set=a.2458001390952660&type=3" },
    { image: require("./../../images/csr/csr_img_5.webp"), membername: ' स्वस्थ बस्ती, स्वस्थ शहर" विशेष स्वास्थ्य जाँच शिविर', URL: "https://www.facebook.com/media/set/?set=a.2249232778496190&type=3" },
    { image: require("./../../images/csr/csr_img_6.webp"), membername: " Free Eyes Test Camp", URL: "https://www.facebook.com/media/set/?set=a.1868090559943749&type=3" },
    { image: require("./../../images/csr/csr6.webp"), membername: " Free Eyes Test N Free Specs Distribution For Students N Teachers", URL: "https://www.facebook.com/media/set/?set=a.1829073787178760&type=3" },
    { image: require("./../../images/csr/csr3.webp"), membername: "  Children's Health And Initiative For Learning Development", URL: "https://www.facebook.com/media/set/?set=a.1813365318749607&type=3" },
    { image: require("./../../images/csr/csr4.webp"), membername: " World Environment Day Trees Planting With Tehsil Bar Association", URL: "https://www.facebook.com/media/set/?set=a.1690991430986997&type=3" },
    { image: require("./../../images/csr/csr8.webp"), membername: " Empowering Girls Education", URL: "https://www.facebook.com/media/set/?set=a.1662202183865922&type=3" },
    { image: require("./../../images/csr/csr12.webp"), membername: " ABHYUDAY-18 At Ashoka Institute Varanasi, Shadow As Sponsor And Digital Partner", URL: "https://www.facebook.com/media/set/?set=a.1604089813010493&type=3" },
    { image: require("./../../images/csr/csr1.webp"), membername: " Children Health Initiative Learning And Development", URL: "https://www.facebook.com/media/set/?set=a.1813365318749607&type=3" },
    { image: require("./../../images/csr/csr7.webp"), membername: " Diwali Sweet Distribution", URL: "https://www.facebook.com/media/set/?set=a.1592437447509063&type=3" },
    { image: require("./../../images/csr/csr11.webp"), membername: " SADRAG Adobe NGO", URL: "https://www.facebook.com/media/set/?set=a.1592448180841323&type=3" },
    { image: require("./../../images/csr/csr2.webp"), membername: " Educational Things Distribution", URL: "" }
  ];
  const options = {
    loop: true,
    autoplay: false,
    margin: 30,
    autoplayTimeout: 6000,
    nav: true,
    dots: true,
    navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    responsive: { 400: { items: 1 }, 540: { items: 1 }, 768: { items: 2 }, 991: { items: 4 }, 1350: { items: 4 } }
  };
  return (
    <>
      <section className="mobile-page-padding h2tage ptb_40 bg-repeat bacg-ser">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-xl-12 col-lg-12 col-md-12">
              <div className="section-head ggggg">
                <div className="sx-separator-outer separator-center">
                  <div className="">
                    <h2 className="ert678">CSR (Corporate Social Responsibility)</h2>
                    <p>We believe success is not just measured by profits, but by the positive change we create in the lives of people and the planet</p>
                  </div>
                </div>
              </div>
            </div>
            <OwlCarousel className="owl-carousel testimonial-home-two owl-btn-vertical-center" {...options}>
              {testimonials2.map((item, index) => (
                <div className="item" key={index}>
                  <div className="hover-animation-1 bg-gray">
                    <div className="testimonial-detail clearfix">
                      <div className="scale-in-center dfgh34235">
                        <img src={item.image} alt="" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </OwlCarousel>
          </div>
        </div>
      </section>
    </>
  );
};

const Testimonials = () => {
  const logos = [
    { videoURL: "https://www.youtube.com/embed/JT05eaxlEjo?si=dC8BBIKHk9vwGQh1" },
    { videoURL: "https://www.youtube.com/embed/ooTdN7cH-Wc?si=fRL2tsndKM0sqgj-" },
    { videoURL: "https://www.youtube.com/embed/LvSUUofi538?si=015oEzRu1rkHDBv_" },
    { videoURL: "https://www.youtube.com/embed/crcifaRLERo?si=PNXdMDsyDnyrZvKA" },
    { videoURL: "https://www.youtube.com/embed/5ioMzTLN0-A?si=G_2KxJZ-ZV1uhrc3" },
    { videoURL: "https://www.youtube.com/embed/ge18llcgiPI?si=On5LMSnuPmvBDdoe" },
    { videoURL: "https://www.youtube.com/embed/tZZ0rjEF-24?si=P95Hqhc6tZ09BTOJ" },
    { videoURL: "https://www.youtube.com/embed/eWr8w2AFLts?si=qCu2J9MQnE85LLt_" }
  ];
  const options = {
    loop: true,
    autoplay: false,
    margin: 30,
    autoplayTimeout: 6000,
    nav: true,
    dots: true,
    navText: ['<i className="fa fa-angle-left"></i>', '<i className="fa fa-angle-right"></i>'],
    responsive: { 400: { items: 1 }, 540: { items: 1 }, 768: { items: 2 }, 991: { items: 3 }, 1024: { items: 4 } }
  };
  return (
    <>
      <div className="section-full mobile-page-padding p-t80 p-b10 bg-repeat ">
        <div className="container m-b40">
          <div className="section-head">
            <div className={`sx-separator-outer `}>
              <div className="text-center">
                <h3 className="wfgrbwe ert678 mb-3">What Our Clients Say!</h3>
                <h6>The Voice of Experience – Real People, Real Reviews</h6>
              </div>
            </div>
          </div>
          <div className="section-content">
            <div className="client-grid">
              <div className="row justify-content-center">
                <OwlCarousel className="owl-carousel testimonial-home-two owl-btn-vertical-center" {...options}>
                  {logos.map((item, index) => (
                    <div className="item" key={index}>
                      <div className="hover-animation-1 bg-gray">
                        <div className="testimonial-detail clearfix">
                          <div className="scale-in-center dfgh34235">
                            <iframe className="video-frame" title="Making your vision" width="100%" height={120} src={item.videoURL} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </OwlCarousel>
              </div>
            </div>
          </div>
          <button className="darksoul-hover-fill-button2 sdfhgjmhjhmgnhfgdfsdgfhbd" type="button">
            <div className="color-fill-2"></div>
            <a href="https://www.youtube.com/playlist?list=PLDkX--C13HsPwuk2jr9g7F65OhoxejmTh" target="_blank" className=""><span>View Testimonials <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></span></a>
          </button>
        </div>
      </div>
    </>
  );
};

const Servicevideo = () => {
  const logos = [
    { videoURL: "https://www.youtube.com/embed/nDaNmmzhl48" },
    { videoURL: "https://www.youtube.com/embed/ODF2KY4-o_Q" },
    { videoURL: "https://www.youtube.com/embed/einRn7-WPSQ" },
    { videoURL: "https://www.youtube.com/embed/GpgMxShCm2Q" },
    { videoURL: "https://www.youtube.com/embed/vAyw5P7q7Y8" },
    { videoURL: "https://www.youtube.com/embed/Ji4EmBEU3b0" },
    { videoURL: "https://www.youtube.com/embed/tWI54RRVJX8" },
    { videoURL: "https://www.youtube.com/embed/vR3lMSvyHik" }
  ];
  const options = {
    loop: true,
    autoplay: false,
    margin: 30,
    autoplayTimeout: 6000,
    nav: true,
    dots: true,
    navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
    responsive: { 400: { items: 1 }, 540: { items: 1 }, 768: { items: 2 }, 991: { items: 3 }, 1024: { items: 4 } }
  };
  return (
    <>
      <div className="section-full mobile-page-padding p-t80 p-b10 bg-repeat">
        <div className="container m-b40">
          <div className="section-head">
            <div className={`sx-separator-outer `}>
              <div className="text-center">
                <h3 className="wfgrbwe ert678 mb-3">How We Help You Grow</h3>
                <p>Explore how our services meet your needs, match your expectations, and power your progress.</p>
              </div>
            </div>
          </div>
          <div className="section-content">
            <div className="client-grid">
              <div className="row justify-content-center">
                <OwlCarousel className="owl-carousel testimonial-home-two owl-btn-vertical-center" {...options}>
                  {logos.map((item, index) => (
                    <div className="item" key={index}>
                      <div className="hover-animation-1 bg-gray">
                        <div className="testimonial-detail clearfix">
                          <div className="scale-in-center dfgh34235">
                            <iframe className="video-frame" title="Making your vision" width="100%" height={120} src={item.videoURL} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </OwlCarousel>
              </div>
            </div>
          </div>
          <button className="darksoul-hover-fill-button2 sdfhgjmhjhmgnhfgdfsdgfhbd" type="button">
            <div className="color-fill-2"></div>
            <a href="https://www.youtube.com/@Shadowinfosystem" target="_blank" className=""><span>View More <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></span></a>
          </button>
        </div>
      </div>
    </>
  );
};

const CommenEnquiry = () => {
  return (
    <>
      <div className="section-full  mobile-page-padding p-t80 p-b10 bg-repeat bacg-ser">
        <div className="container">
          <div className="section-head">
            <div className="sx-separator-outer separator-center">
              <div className="bg-repeat-x color-change">
                <h2 className="ert678">Let's Code Your Success Story Together</h2>
                <p>Get in touch with one of our skilled developers to begin receiving the best design and development services for your ultimate website.</p>
              </div>
              <div className="common-enq-bot">
                <a href="https://api.whatsapp.com/send?phone=+918285560008&text=Hello Shadow" target="_blank" className="">
                  <img className="wdmwoncc019281" src={require("./../../images/icon/whatsapp-button (1).png")} alt="" />
                </a>
                <span>OR</span>
                <a href="tel:+91-8800384880" target="_blank" className="">
                  <img className="wdmwoncc019281" src={require("./../../images/icon/Call-Now-Button.png")} alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

class Home5 extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Best IT Company - Shadow infosystem</title>
          <meta
            name="description"
            content="Shadow infosystem is a leading IT company specializing in custom software development. Offering innovative solutions to enhance business efficiency and drive digital transformation."
          />
          <meta name="keywords" content="Best IT Company in Noida" />
          <link rel="canonical" href="https://www.shadowinfosystem.com/" />
        </Helmet>
        <Header2 />
        <div className="page-content home-page min-h-screen bg-white text-slate-900 antialiased font-sans">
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
      </>
    );
  }
}
export default Home5;

