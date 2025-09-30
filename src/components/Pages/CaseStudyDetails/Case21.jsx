import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyTrishul/Banner";
import Innovation from "./../../Elements/CaseStudyTrishul/Innovation";
import Overview from "./../../Elements/CaseStudyTrishul/Overview";
import Techstack from "./../../Elements/CaseStudyTrishul/Techstack";
import Challenges from "./../../Elements/CaseStudyTrishul/Challenges";
import Solutions from "./../../Elements/CaseStudyTrishul/Solutions";
import VideoBg from "./../../Elements/CaseStudyTrishul/VideoSection";
import Results from "./../../Elements/CaseStudyTrishul/Results";
import Social from "./../../Elements/CaseStudyTrishul/Social";
import ClientsReview from "./../../Elements/CaseStudyTrishul/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Trishul Engineering Co</title>
          <meta
            name="description"
            content="Case Study | Trishul Engineering Co"
          />
          <meta name="keywords" content="Case Study | Trishul Engineering Co" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-trishul"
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
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
