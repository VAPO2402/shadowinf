import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyGreenvent/Banner";
import Innovation from "./../../Elements/CaseStudyGreenvent/Innovation";
import Overview from "./../../Elements/CaseStudyGreenvent/Overview";
import Techstack from "./../../Elements/CaseStudyGreenvent/Techstack";
import Challenges from "./../../Elements/CaseStudyGreenvent/Challenges";
import Solutions from "./../../Elements/CaseStudyGreenvent/Solutions";
import VideoBg from "./../../Elements/CaseStudyGreenvent/VideoSection";
import Results from "./../../Elements/CaseStudyGreenvent/Results";
import Social from "./../../Elements/CaseStudyGreenvent/Social";
import ClientsReview from "./../../Elements/CaseStudyGreenvent/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Greenvent</title>
          <meta name="description" content="Case Study | Greenvent" />
          <meta name="keywords" content="Case Study | Greenvent" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-greenvent"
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
