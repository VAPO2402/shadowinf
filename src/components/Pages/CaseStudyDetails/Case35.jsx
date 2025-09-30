import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyGCTC/Banner";
import Innovation from "./../../Elements/CaseStudyGCTC/Innovation";
import Overview from "./../../Elements/CaseStudyGCTC/Overview";
import Techstack from "./../../Elements/CaseStudyGCTC/Techstack";
import Challenges from "./../../Elements/CaseStudyGCTC/Challenges";
import Solutions from "./../../Elements/CaseStudyGCTC/Solutions";
import VideoBg from "./../../Elements/CaseStudyGCTC/VideoSection";
import Results from "./../../Elements/CaseStudyGCTC/Results";
import Social from "./../../Elements/CaseStudyGCTC/Social";
import ClientsReview from "./../../Elements/CaseStudyGCTC/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | GCTC</title>
          <meta name="description" content="Case Study | GCTC" />
          <meta name="keywords" content="Case Study | GCTC" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-gctc"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          {/* <Solutions /> */}
          {/* <VideoBg /> */}
          {/* <Results /> */}
          <Social />
          <Techstack />
          {/* <Innovation /> */}
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
