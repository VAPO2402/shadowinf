import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyVitalIndia/Banner";
import Innovation from "./../../Elements/CaseStudyVitalIndia/Innovation";
import Overview from "./../../Elements/CaseStudyVitalIndia/Overview";
import Techstack from "./../../Elements/CaseStudyVitalIndia/Techstack";
import Challenges from "./../../Elements/CaseStudyVitalIndia/Challenges";
import Solutions from "./../../Elements/CaseStudyVitalIndia/Solutions";
import VideoBg from "./../../Elements/CaseStudyVitalIndia/VideoSection";
import Results from "./../../Elements/CaseStudyVitalIndia/Results";
import Social from "./../../Elements/CaseStudyVitalIndia/Social";
import ClientsReview from "./../../Elements/CaseStudyVitalIndia/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Vital India</title>
          <meta name="description" content="Case Study | Vital India" />
          <meta name="keywords" content="Case Study | Vital India" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-vital-india"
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
