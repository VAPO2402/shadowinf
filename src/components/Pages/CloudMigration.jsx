import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Users, Lightbulb, Palette, Code, Rocket, Braces, Server, Blocks, Box, FileCode, ShoppingBag, Database, Code2, BrainCircuit, Smartphone, Play, Shield, Wrench, RefreshCcw, CheckCircle, Clock, Trophy, BarChart3, Smile, Handshake, Zap, Timer, Star, Globe, MessageCircle, Cloud } from "lucide-react";
import Header3 from "./../Common/Header3";
import Footer2 from "./../Common/Footer2";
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
  CTA,
  EnhancedDevServices,
  Process
} from "../Sections";
import "../../assets/css/responsive.css";
import "../../assets/css/shared-styles.css";
import content from "./content/cloudMigration.json";
// Image resolver for JSON-defined image paths under ../../images/**
const imagesContext = require.context("../../images", true, /\.(png|jpe?g|webp|svg)$/);
const resolveImage = (pathFromSrcImages) => {
  const tryKeys = (p) => {
    const rel = p.replace(/^\.\.\/\.\.\/images\//, "./");
    return imagesContext(rel);
  };
  try {
    return tryKeys(pathFromSrcImages);
  } catch (e1) {
    // Try common alternate extensions
    if (/\.jpg$/i.test(pathFromSrcImages)) {
      try { return tryKeys(pathFromSrcImages.replace(/\.jpg$/i, ".webp")); } catch (e2) {}
      try { return tryKeys(pathFromSrcImages.replace(/\.jpg$/i, ".png")); } catch (e3) {}
    }
    // Fallback placeholder
    try { return require("../../logo.svg"); } catch (_) { return ""; }
  }
};

// Cloud Migration page (layout identical to WebsiteDevelopment)
const CloudMigration = () => {
  const [videoMeta, setVideoMeta] = useState({});
  const [preloadedVideos, setPreloadedVideos] = useState(new Set());

  // Icon name -> component map for JSON-driven content
  const iconMap = {
    ArrowRight, ArrowUpRight, Users, Lightbulb, Palette, Code, Rocket, Braces, Server, Blocks, Box, FileCode, ShoppingBag, Database, Code2, BrainCircuit, Smartphone, Play, Shield, Wrench, RefreshCcw, CheckCircle, Clock, Trophy, BarChart3, Smile, Handshake, Zap, Timer, Star, Globe, MessageCircle, Cloud
  };

  // Helper: extract 11-char YouTube ID from various URL forms
  const extractYouTubeId = (input) => {
    if (!input || typeof input !== 'string') return '';
    const patterns = [
      /(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/,
      /^([a-zA-Z0-9_-]{11})$/,
    ];
    for (const re of patterns) {
      const m = input.match(re);
      if (m && m[1]) return m[1];
    }
    if (input.includes('/embed/')) {
      let seg = input.split('/embed/')[1] || '';
      seg = seg.split('?')[0];
      const m2 = seg.match(/^([a-zA-Z0-9_-]{11})/);
      if (m2 && m2[1]) return m2[1];
    }
    return '';
  };

  // Styles are now imported from shared-styles.css

  // Build props from JSON (no hardcoded strings in JSX)
  const breadcrumbsItems = content.breadcrumbs;

  const heroProps = {
    badge: {
      icon: iconMap[content.hero.badge.icon],
      text: content.hero.badge.text,
      iconColor: content.hero.badge.iconColor
    },
    title: content.hero.title,
    subtitle: content.hero.subtitle,
    primaryButton: {
      text: content.hero.primaryButton.text,
      onClick: () => {},
      icon: iconMap[content.hero.primaryButton.icon]
    },
    secondaryButton: {
      text: content.hero.secondaryButton.text,
      onClick: () => {},
      icon: iconMap[content.hero.secondaryButton.icon]
    },
    stats: content.hero.stats.map(s => ({ value: s.value, label: s.label, icon: iconMap[s.icon] }))
  };

  const whyUsProps = {
    title: content.whyUs.title,
    subtitle: content.whyUs.subtitle,
    features: content.whyUs.features.map(f => ({ icon: iconMap[f.icon], title: f.title, description: f.description })),
    stats: content.whyUs.stats.map(s => ({ value: s.value, label: s.label, icon: iconMap[s.icon] })),
    ctaButton: { text: content.whyUs.ctaButton.text, href: content.whyUs.ctaButton.href, icon: iconMap[content.whyUs.ctaButton.icon] }
  };

  const clientList = content.clients.list.map(c => ({
    name: c.name,
    countries: c.countries,
    image: resolveImage(c.image)
  }));

  const clientListProps = {
    badge: { icon: iconMap[content.clients.badge.icon], text: content.clients.badge.text, iconColor: content.clients.badge.iconColor, backgroundColor: content.clients.badge.backgroundColor },
    title: content.clients.title,
    subtitle: content.clients.subtitle,
    clients: clientList,
    ctaButton: { text: content.clients.ctaButton.text, href: content.clients.ctaButton.href, icon: iconMap[content.clients.ctaButton.icon] },
    backgroundImage: resolveImage(content.clients.backgroundImage)
  };

  const videoFaqProps = {
    badge: { icon: iconMap[content.videoFAQ.badge.icon], text: content.videoFAQ.badge.text, iconColor: content.videoFAQ.badge.iconColor },
    title: content.videoFAQ.title,
    subtitle: content.videoFAQ.subtitle,
    videoId: content.videoFAQ.videoId,
    videoTitle: content.videoFAQ.videoTitle,
    videoInfo: content.videoFAQ.videoInfo,
    features: content.videoFAQ.features.map(f => ({ icon: iconMap[f.icon], title: f.title, description: f.description })),
    watchButton: { text: content.videoFAQ.watchButton.text, icon: iconMap[content.videoFAQ.watchButton.icon] }
  };

  const enhancedServicesProps = {
    badge: content.enhancedServices.badge,
    title: content.enhancedServices.title,
    subtitle: content.enhancedServices.subtitle,
    services: content.enhancedServices.services.map(s => ({ ...s, icon: iconMap[s.icon] })),
    ctaText: "Looking for something specific like Django, React Native, or headless CMS?",
    ctaButton: { text: "Start Your Project", onClick: () => {} }
  };

  const technologiesList = content.technologies.list;
  const techBrandColors = content.technologies.brandColors;

  const processProps = {
    badge: content.process.badge,
    title: content.process.title,
    subtitle: content.process.subtitle,
    processSteps: content.process.steps.map(s => ({ ...s, icon: iconMap[s.icon] })),
    ctaButton: { text: "Start Your Project Journey", onClick: () => {} },
    ctaSubtext: "Ready to transform your digital presence? Let's discuss your vision."
  };

  const maintenanceMigrationProps = {
    badge: { icon: iconMap[content.maintenanceMigration.badge.icon], text: content.maintenanceMigration.badge.text, iconColor: content.maintenanceMigration.badge.iconColor, backgroundColor: content.maintenanceMigration.badge.backgroundColor },
    title: content.maintenanceMigration.title,
    subtitle: content.maintenanceMigration.subtitle,
    maintenance: {
      ...content.maintenanceMigration.maintenance,
      icon: iconMap[content.maintenanceMigration.maintenance.icon],
      features: content.maintenanceMigration.maintenance.features.map(f => ({ icon: iconMap[f.icon], text: f.text }))
    },
    migration: {
      ...content.maintenanceMigration.migration,
      icon: iconMap[content.maintenanceMigration.migration.icon],
      features: content.maintenanceMigration.migration.features.map(f => ({ icon: iconMap[f.icon], text: f.text }))
    },
    ctaButton: { text: content.maintenanceMigration.ctaButton.text, icon: iconMap[content.maintenanceMigration.ctaButton.icon] }
  };

  const testimonials = content.testimonials.videos.map(v => ({ text: "", author: "", company: "", video: v }));

  const faqTitle = content.faq.title;
  const faqs = (content.faq && Array.isArray(content.faq.items)) ? content.faq.items : [];

  const ctaProps = {
    badge: { ...content.cta.badge, icon: iconMap[content.cta.badge.icon] },
    title: content.cta.title,
    titleHighlight: content.cta.titleHighlight,
    subtitle: content.cta.subtitle,
    primaryButton: { ...content.cta.primaryButton, icon: iconMap[content.cta.primaryButton.icon], onClick: () => {} },
    secondaryButton: { ...content.cta.secondaryButton, icon: iconMap[content.cta.secondaryButton.icon], onClick: () => {} }
  };

  return (
    <>
              <Header3 />
      <div className="page-content min-h-screen bg-white">
        {/* Breadcrumbs */}
        <Breadcrumbs 
          items={breadcrumbsItems}
        />

        {/* Hero Section */}
        <Hero 
          badge={heroProps.badge}
          title={heroProps.title}
          subtitle={heroProps.subtitle}
          primaryButton={heroProps.primaryButton}
          secondaryButton={heroProps.secondaryButton}
          stats={heroProps.stats}
        />

        {/* Why Us Section */}
        <WhyUs 
          title={whyUsProps.title}
          subtitle={whyUsProps.subtitle}
          features={whyUsProps.features}
          stats={whyUsProps.stats}
          ctaButton={whyUsProps.ctaButton}
        />

        {/* Client List Section */}
        <ClientList 
          badge={clientListProps.badge}
          title={clientListProps.title}
          subtitle={clientListProps.subtitle}
          clients={clientListProps.clients}
          ctaButton={clientListProps.ctaButton}
          backgroundImage={clientListProps.backgroundImage}
        />

        {/* Video FAQ Section */}
        <VideoFAQ 
          badge={videoFaqProps.badge}
          title={videoFaqProps.title}
          subtitle={videoFaqProps.subtitle}
          videoId={videoFaqProps.videoId}
          videoTitle={videoFaqProps.videoTitle}
          videoInfo={videoFaqProps.videoInfo}
          features={videoFaqProps.features}
          watchButton={videoFaqProps.watchButton}
        />

        {/* Services Section - Development specific */}
        <EnhancedDevServices 
          badge={enhancedServicesProps.badge}
          title={enhancedServicesProps.title}
          subtitle={enhancedServicesProps.subtitle}
          services={enhancedServicesProps.services}
          ctaText={enhancedServicesProps.ctaText}
          ctaButton={enhancedServicesProps.ctaButton}
        />

        {/* Technologies */}
        <Technologies 
          title={content.technologies.title}
          subtitle={content.technologies.subtitle}
          technologies={technologiesList}
          techBrandColors={techBrandColors}
        />

        <Process 
          badge={processProps.badge}
          title={processProps.title}
          subtitle={processProps.subtitle}
          processSteps={processProps.processSteps}
          ctaButton={processProps.ctaButton}
          ctaSubtext={processProps.ctaSubtext}
        />

        {/* Website Maintenance & Migration */}
        <MaintenanceMigration 
          badge={maintenanceMigrationProps.badge}
          title={maintenanceMigrationProps.title}
          subtitle={maintenanceMigrationProps.subtitle}
          maintenance={maintenanceMigrationProps.maintenance}
          migration={maintenanceMigrationProps.migration}
          ctaButton={maintenanceMigrationProps.ctaButton}
        />

        {/* Testimonials with Video */}
        <Testimonials 
          title={content.testimonials.title}
          subtitle={content.testimonials.subtitle}
          testimonials={testimonials}
          defaultReviews={content.testimonials.defaultReviews}
          videoMeta={videoMeta}
        />

        {/* FAQ Section */}
        <FAQ 
          title={faqTitle}
          faqs={faqs}
        />

        {/* CTA Section */}
        <CTA 
          badge={ctaProps.badge}
          title={ctaProps.title}
          titleHighlight={ctaProps.titleHighlight}
          subtitle={ctaProps.subtitle}
          primaryButton={ctaProps.primaryButton}
          secondaryButton={ctaProps.secondaryButton}
        />
      </div>
      <Footer2 />
    </>
  );
};

export default CloudMigration;


