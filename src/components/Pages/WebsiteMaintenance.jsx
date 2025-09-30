import React, { useState, useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Users, Lightbulb, Palette, Code, Rocket, Braces, Server, Blocks, Box, FileCode, ShoppingBag, Database, Code2, BrainCircuit, Smartphone, Play, Shield, Wrench, RefreshCcw, CheckCircle, Clock, Trophy, BarChart3, Smile, Handshake, Zap, Timer, Star, Globe, MessageCircle } from "lucide-react";
import Header2 from "./../Common/Header3";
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
import content from "./content/websiteMaintenance.json";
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
    if (/\.jpg$/i.test(pathFromSrcImages)) {
      try { return tryKeys(pathFromSrcImages.replace(/\.jpg$/i, ".webp")); } catch (e2) {}
      try { return tryKeys(pathFromSrcImages.replace(/\.jpg$/i, ".png")); } catch (e3) {}
    }
    try { return require("../../logo.svg"); } catch (_) { return ""; }
  }
};

const WebsiteMaintenance = () => {
  const [videoMeta, setVideoMeta] = useState({});
  const [preloadedVideos, setPreloadedVideos] = useState(new Set());

  // Check if content is loaded properly
  useEffect(() => {
    if (!content) {
      console.error('WebsiteMaintenance: Content is undefined or null');
    }
  }, []);

  const iconMap = {
    ArrowRight, ArrowUpRight, Users, Lightbulb, Palette, Code, Rocket, Braces, Server, Blocks, Box, FileCode, ShoppingBag, Database, Code2, BrainCircuit, Smartphone, Play, Shield, Wrench, RefreshCcw, CheckCircle, Clock, Trophy, BarChart3, Smile, Handshake, Zap, Timer, Star, Globe, MessageCircle
  };

  // Safe icon getter with fallback
  const getIcon = (iconName) => {
    const icon = iconMap[iconName];
    if (!icon) {
      console.warn(`Icon '${iconName}' not found in iconMap`);
      return iconMap['Shield']; // Fallback to Shield icon
    }
    return icon;
  };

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

  const breadcrumbsItems = content.breadcrumbs;

  const heroProps = {
    badge: {
      icon: getIcon(content.hero.badge.icon),
      text: content.hero.badge.text,
      iconColor: content.hero.badge.iconColor
    },
    title: content.hero.title,
    subtitle: content.hero.subtitle,
    primaryButton: {
      text: content.hero.primaryButton.text,
      onClick: () => {},
      icon: getIcon(content.hero.primaryButton.icon)
    },
    secondaryButton: {
      text: content.hero.secondaryButton.text,
      onClick: () => {},
      icon: getIcon(content.hero.secondaryButton.icon)
    },
    stats: content.hero.stats.map(s => ({ value: s.value, label: s.label, icon: getIcon(s.icon) }))
  };

  const whyUsProps = {
    title: content.whyUs.title,
    subtitle: content.whyUs.subtitle,
    features: content.whyUs.features.map(f => ({ icon: getIcon(f.icon), title: f.title, description: f.description })),
    stats: content.whyUs.stats.map(s => ({ value: s.value, label: s.label, icon: getIcon(s.icon) })),
    ctaButton: { text: content.whyUs.ctaButton.text, href: content.whyUs.ctaButton.href, icon: getIcon(content.whyUs.ctaButton.icon) }
  };

  const clientList = content.clients.list.map(c => ({
    name: c.name,
    countries: c.countries,
    image: resolveImage(c.image)
  }));

  const clientListProps = {
    badge: { icon: getIcon(content.clients.badge.icon), text: content.clients.badge.text, iconColor: content.clients.badge.iconColor, backgroundColor: content.clients.badge.backgroundColor },
    title: content.clients.title,
    subtitle: content.clients.subtitle,
    clients: clientList,
    ctaButton: { text: content.clients.ctaButton.text, href: content.clients.ctaButton.href, icon: getIcon(content.clients.ctaButton.icon) },
    backgroundImage: resolveImage(content.clients.backgroundImage)
  };

  const videoFaqProps = {
    badge: { icon: getIcon(content.videoFAQ.badge.icon), text: content.videoFAQ.badge.text, iconColor: content.videoFAQ.badge.iconColor },
    title: content.videoFAQ.title,
    subtitle: content.videoFAQ.subtitle,
    videoId: content.videoFAQ.videoId,
    videoTitle: content.videoFAQ.videoTitle,
    videoInfo: content.videoFAQ.videoInfo,
    features: content.videoFAQ.features.map(f => ({ icon: getIcon(f.icon), title: f.title, description: f.description })),
    watchButton: { text: content.videoFAQ.watchButton.text, icon: getIcon(content.videoFAQ.watchButton.icon) }
  };

  const enhancedServicesProps = {
    badge: content.enhancedServices.badge,
    title: content.enhancedServices.title,
    subtitle: content.enhancedServices.subtitle,
    services: content.enhancedServices.services.map(s => ({ ...s, icon: getIcon(s.icon) })),
    ctaText: "Looking for something specific like uptime SLAs or incident response?",
    ctaButton: { text: "Secure My Website", onClick: () => {} }
  };

  const technologiesList = content.technologies.list;
  const techBrandColors = content.technologies.brandColors;

  const processProps = {
    badge: content.process.badge,
    title: content.process.title,
    subtitle: content.process.subtitle,
    processSteps: content.process.steps.map(s => ({ ...s, icon: getIcon(s.icon) })),
    ctaButton: { text: "Start Your Maintenance Plan", onClick: () => {} },
    ctaSubtext: "Keep your site secure, fast, and worry‑free with expert care."
  };

  const maintenanceMigrationProps = {
    badge: { icon: getIcon(content.maintenanceMigration.badge.icon), text: content.maintenanceMigration.badge.text, iconColor: content.maintenanceMigration.badge.iconColor, backgroundColor: content.maintenanceMigration.badge.backgroundColor },
    title: content.maintenanceMigration.title,
    subtitle: content.maintenanceMigration.subtitle,
    maintenance: {
      ...content.maintenanceMigration.maintenance,
      icon: getIcon(content.maintenanceMigration.maintenance.icon),
      features: content.maintenanceMigration.maintenance.features.map(f => ({ icon: getIcon(f.icon), text: f.text }))
    },
    migration: {
      ...content.maintenanceMigration.migration,
      icon: getIcon(content.maintenanceMigration.migration.icon),
      features: content.maintenanceMigration.migration.features.map(f => ({ icon: getIcon(f.icon), text: f.text }))
    },
    ctaButton: { text: content.maintenanceMigration.ctaButton.text, icon: getIcon(content.maintenanceMigration.ctaButton.icon) }
  };

  const testimonials = content.testimonials.videos.map(v => ({ text: "", author: "", company: "", video: v }));

  const faqTitle = content.faq.title;
  const faqs = (content.faq && Array.isArray(content.faq.items)) ? content.faq.items : [];

  const ctaProps = {
    badge: { ...content.cta.badge, icon: getIcon(content.cta.badge.icon) },
    title: content.cta.title,
    titleHighlight: content.cta.titleHighlight,
    subtitle: content.cta.subtitle,
    primaryButton: { ...content.cta.primaryButton, icon: getIcon(content.cta.primaryButton.icon), onClick: () => {} },
    secondaryButton: { ...content.cta.secondaryButton, icon: getIcon(content.cta.secondaryButton.icon), onClick: () => {} }
  };

  return (
    <>
      <Header2 />
      <div className="page-content min-h-screen bg-white">
        <Breadcrumbs 
          items={breadcrumbsItems}
        />

        <Hero 
          badge={heroProps.badge}
          title={heroProps.title}
          subtitle={heroProps.subtitle}
          primaryButton={heroProps.primaryButton}
          secondaryButton={heroProps.secondaryButton}
          stats={heroProps.stats}
        />

        <WhyUs 
          title={whyUsProps.title}
          subtitle={whyUsProps.subtitle}
          features={whyUsProps.features}
          stats={whyUsProps.stats}
          ctaButton={whyUsProps.ctaButton}
        />

        <ClientList 
          badge={clientListProps.badge}
          title={clientListProps.title}
          subtitle={clientListProps.subtitle}
          clients={clientListProps.clients}
          ctaButton={clientListProps.ctaButton}
          backgroundImage={clientListProps.backgroundImage}
        />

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

        <EnhancedDevServices 
          badge={enhancedServicesProps.badge}
          title={enhancedServicesProps.title}
          subtitle={enhancedServicesProps.subtitle}
          services={enhancedServicesProps.services}
          ctaText={enhancedServicesProps.ctaText}
          ctaButton={enhancedServicesProps.ctaButton}
        />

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

        <MaintenanceMigration 
          badge={maintenanceMigrationProps.badge}
          title={maintenanceMigrationProps.title}
          subtitle={maintenanceMigrationProps.subtitle}
          maintenance={maintenanceMigrationProps.maintenance}
          migration={maintenanceMigrationProps.migration}
          ctaButton={maintenanceMigrationProps.ctaButton}
        />

        <Testimonials 
          title={content.testimonials.title}
          subtitle={content.testimonials.subtitle}
          testimonials={testimonials}
          defaultReviews={content.testimonials.defaultReviews}
          videoMeta={videoMeta}
        />

        <FAQ 
          title={faqTitle}
          faqs={faqs}
        />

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

export default WebsiteMaintenance;


