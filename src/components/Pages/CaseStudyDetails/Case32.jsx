import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyWorldOfVedam/Banner";
import Innovation from "./../../Elements/CaseStudyWorldOfVedam/Innovation";
import Overview from "./../../Elements/CaseStudyWorldOfVedam/Overview";
import Techstack from "./../../Elements/CaseStudyWorldOfVedam/Techstack";
import Challenges from "./../../Elements/CaseStudyWorldOfVedam/Challenges";
import Solutions from "./../../Elements/CaseStudyWorldOfVedam/Solutions";
import VideoBg from "./../../Elements/CaseStudyWorldOfVedam/VideoSection";
import Results from "./../../Elements/CaseStudyWorldOfVedam/Results";
import Social from "./../../Elements/CaseStudyWorldOfVedam/Social";
import ClientsReview from "./../../Elements/CaseStudyWorldOfVedam/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | World Of Vedam</title>
          <meta name="description" content="Case Study | World Of Vedam" />
          <meta name="keywords" content="Case Study | World Of Vedam" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-worldofvedam"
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
