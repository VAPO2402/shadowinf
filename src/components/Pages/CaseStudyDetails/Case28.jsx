import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyNepalGlowSkin/Banner";
import Innovation from "./../../Elements/CaseStudyNepalGlowSkin/Innovation";
import Overview from "./../../Elements/CaseStudyNepalGlowSkin/Overview";
import Techstack from "./../../Elements/CaseStudyNepalGlowSkin/Techstack";
import Challenges from "./../../Elements/CaseStudyNepalGlowSkin/Challenges";
import Solutions from "./../../Elements/CaseStudyNepalGlowSkin/Solutions";
import VideoBg from "./../../Elements/CaseStudyNepalGlowSkin/VideoSection";
import Results from "./../../Elements/CaseStudyNepalGlowSkin/Results";
import Social from "./../../Elements/CaseStudyNepalGlowSkin/Social";
import ClientsReview from "./../../Elements/CaseStudyNepalGlowSkin/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Glow Skin & Dental Clinic</title>
          <meta
            name="description"
            content="Case Study | Glow Skin & Dental Clinic"
          />
          <meta
            name="keywords"
            content="Case Study | Glow Skin & Dental Clinic"
          />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-glow-skin-dental"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          {/* <Solutions /> */}
          {/* <VideoBg /> */}
          <Results />
          <Social />
          {/* <Techstack /> */}
          {/* <Innovation /> */}
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
