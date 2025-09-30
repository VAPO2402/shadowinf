import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyAndosaLab/Banner";
import Innovation from "./../../Elements/CaseStudyAndosaLab/Innovation";
import Overview from "./../../Elements/CaseStudyAndosaLab/Overview";
import Techstack from "./../../Elements/CaseStudyAndosaLab/Techstack";
import Challenges from "./../../Elements/CaseStudyAndosaLab/Challenges";
import Solutions from "./../../Elements/CaseStudyAndosaLab/Solutions";
import VideoBg from "./../../Elements/CaseStudyAndosaLab/VideoSection";
import Results from "./../../Elements/CaseStudyAndosaLab/Results";
import Social from "./../../Elements/CaseStudyAndosaLab/Social";
import ClientsReview from "./../../Elements/CaseStudyAndosaLab/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Andosa Lab</title>
          <meta name="description" content="Case Study | Andosa Lab" />
          <meta name="keywords" content="Case Study | Andosa Lab" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-andosa"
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
