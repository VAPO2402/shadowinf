import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyIvoryCounty/Banner";
import Innovation from "./../../Elements/CaseStudyIvoryCounty/Innovation";
import Overview from "./../../Elements/CaseStudyIvoryCounty/Overview";
import Techstack from "./../../Elements/CaseStudyIvoryCounty/Techstack";
import Challenges from "./../../Elements/CaseStudyIvoryCounty/Challenges";
import Solutions from "./../../Elements/CaseStudyIvoryCounty/Solutions";
import VideoBg from "./../../Elements/CaseStudyIvoryCounty/VideoSection";
import Results from "./../../Elements/CaseStudyIvoryCounty/Results";
import Social from "./../../Elements/CaseStudyIvoryCounty/Social";
import ClientsReview from "./../../Elements/CaseStudyIvoryCounty/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Ivory County</title>
          <meta name="description" content="Case Study | Ivory County" />
          <meta name="keywords" content="Case Study | Ivory County" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-ivorycounty"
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
