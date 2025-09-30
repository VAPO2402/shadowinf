import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudy300Experts/Banner";
import Innovation from "./../../Elements/CaseStudy300Experts/Innovation";
import Overview from "./../../Elements/CaseStudy300Experts/Overview";
import Techstack from "./../../Elements/CaseStudy300Experts/Techstack";
import Challenges from "./../../Elements/CaseStudy300Experts/Challenges";
import Solutions from "./../../Elements/CaseStudy300Experts/Solutions";
import VideoBg from "./../../Elements/CaseStudy300Experts/VideoSection";
import Results from "./../../Elements/CaseStudy300Experts/Results";
import Social from "./../../Elements/CaseStudy300Experts/Social";
import ClientsReview from "./../../Elements/CaseStudy300Experts/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | 300 Experts</title>
          <meta name="description" content="Case Study | 300 Experts" />
          <meta name="keywords" content="Case Study | 300 Experts" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-300-experts"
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
