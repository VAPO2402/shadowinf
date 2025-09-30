import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyNailRituals/Banner";
import Innovation from "./../../Elements/CaseStudyNailRituals/Innovation";
import Overview from "./../../Elements/CaseStudyNailRituals/Overview";
import Techstack from "./../../Elements/CaseStudyNailRituals/Techstack";
import Challenges from "./../../Elements/CaseStudyNailRituals/Challenges";
import Solutions from "./../../Elements/CaseStudyNailRituals/Solutions";
import VideoBg from "./../../Elements/CaseStudyNailRituals/VideoSection";
import Results from "./../../Elements/CaseStudyNailRituals/Results";
import Social from "./../../Elements/CaseStudyNailRituals/Social";
import ClientsReview from "./../../Elements/CaseStudyNailRituals/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Nail Rituals</title>
          <meta name="description" content="Case Study | Nail Rituals" />
          <meta name="keywords" content="Case Study | Nail Rituals" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-nailrituals"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          <VideoBg />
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
