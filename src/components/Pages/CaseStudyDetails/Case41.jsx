import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyManageCaptive/Banner";
import Overview from "./../../Elements/CaseStudyManageCaptive/Overview";
import Challenges from "./../../Elements/CaseStudyManageCaptive/Challenges";
import VideoBg from "./../../Elements/CaseStudyManageCaptive/VideoSection";
import Results from "./../../Elements/CaseStudyManageCaptive/Results";
import Social from "./../../Elements/CaseStudyManageCaptive/Social";
import ClientsReview from "./../../Elements/CaseStudyManageCaptive/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Manage Captive Solutions </title>
          <meta name="description" content="Case Study || Manage Captive Solutions." />
          <meta name="keywords" content="Case Study || Manage Captive Solutions" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-managecaptive"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          {/* <Solutions /> */}
          <VideoBg />
          <Results />
          <Social />
          {/* <Innovation /> */}
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
