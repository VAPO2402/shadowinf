import React from 'react';
import Header2 from "./../Common/Header3";
import Footer2 from "./../Common/Footer2";
import { Breadcrumbs } from "../Sections";
import ContactHero from "../Elements/ContactUs/Hero";
import ContactStats from "../Elements/ContactUs/Stats";
import ContactForm from "../Elements/ContactUs/ContactForm";
import InfoAndMap from "../Elements/ContactUs/InfoAndMap";
import ContactCTA from "../Elements/ContactUs/CTA";
import FullWidthMap from "../Elements/ContactUs/FullWidthMap";

const ContactPage = () => {
  return (
    <>
      <Header2 />
      <div className="bg-white min-h-screen">
        <Breadcrumbs 
          items={[
            { label: "Home", path: "/", showIcon: true },
            { label: "Contact Us", path: null, isCurrent: true }
          ]}
        />
        <ContactHero />
        <ContactStats />
        <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
              <div className="h-full">
                <ContactForm />
              </div>
              <div className="h-full">
                <InfoAndMap />
              </div>
            </div>
          </div>
        </div>
        <FullWidthMap />
        <ContactCTA />
      </div>
      <Footer2 />
    </>
  );
};

export default ContactPage;