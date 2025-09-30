import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyMicrotek/Banner";
import Innovation from "./../../Elements/CaseStudyMicrotek/Innovation";
import Overview from "./../../Elements/CaseStudyMicrotek/Overview";
import Techstack from "./../../Elements/CaseStudyMicrotek/Techstack";
import Challenges from "./../../Elements/CaseStudyMicrotek/Challenges";
import Solutions from "./../../Elements/CaseStudyMicrotek/Solutions";
import VideoBg from "./../../Elements/CaseStudyMicrotek/VideoSection";
import Results from "./../../Elements/CaseStudyMicrotek/Results";
import Social from "./../../Elements/CaseStudyMicrotek/Social";
import ClientsReview from "./../../Elements/CaseStudyMicrotek/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Microtek</title>
          <meta name="description" content="Case Study | Microtek" />
          <meta name="keywords" content="Case Study | Microtek" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-microtek-group"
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
