import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyOlivastu/Banner";
import Innovation from "./../../Elements/CaseStudyOlivastu/Innovation";
import Overview from "./../../Elements/CaseStudyOlivastu/Overview";
import Techstack from "./../../Elements/CaseStudyOlivastu/Techstack";
import Challenges from "./../../Elements/CaseStudyOlivastu/Challenges";
import Solutions from "./../../Elements/CaseStudyOlivastu/Solutions";
import VideoBg from "./../../Elements/CaseStudyOlivastu/VideoSection";
import Results from "./../../Elements/CaseStudyOlivastu/Results";
import Social from "./../../Elements/CaseStudyOlivastu/Social";
import ClientsReview from "./../../Elements/CaseStudyOlivastu/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Olivastu</title>
          <meta name="description" content="Case Study | Olivastu" />
          <meta name="keywords" content="Case Study | Olivastu" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-olivastu"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          {/* <Solutions /> */}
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
