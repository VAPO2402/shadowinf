import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyMassistCRM/Banner";
import Innovation from "./../../Elements/CaseStudyMassistCRM/Innovation";
import Overview from "./../../Elements/CaseStudyMassistCRM/Overview";
import Techstack from "./../../Elements/CaseStudyMassistCRM/Techstack";
import Challenges from "./../../Elements/CaseStudyMassistCRM/Challenges";
import Solutions from "./../../Elements/CaseStudyMassistCRM/Solutions";
import VideoBg from "./../../Elements/CaseStudyMassistCRM/VideoSection";
import Results from "./../../Elements/CaseStudyMassistCRM/Results";
import Social from "./../../Elements/CaseStudyMassistCRM/Social";
import ClientsReview from "./../../Elements/CaseStudyMassistCRM/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Massist CRM</title>
          <meta name="description" content="Case Study | Massist CRM" />
          <meta name="keywords" content="Case Study | Massist CRM" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-massistcrm"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          {/* <Solutions /> */}
          <VideoBg />
          <Results />
          <Social />
          {/* <Techstack /> */}
          {/* <Innovation /> */}
          {/* <ClientsReview /> */}
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
