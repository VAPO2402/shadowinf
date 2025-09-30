import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyDIPMCouncil/Banner";
import Innovation from "./../../Elements/CaseStudyDIPMCouncil/Innovation";
import Overview from "./../../Elements/CaseStudyDIPMCouncil/Overview";
import Techstack from "./../../Elements/CaseStudyDIPMCouncil/Techstack";
import Challenges from "./../../Elements/CaseStudyDIPMCouncil/Challenges";
import Solutions from "./../../Elements/CaseStudyDIPMCouncil/Solutions";
import VideoBg from "./../../Elements/CaseStudyDIPMCouncil/VideoSection";
import Results from "./../../Elements/CaseStudyDIPMCouncil/Results";
import Social from "./../../Elements/CaseStudyDIPMCouncil/Social";
import ClientsReview from "./../../Elements/CaseStudyDIPMCouncil/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | DIPM Council</title>
          <meta name="description" content="Case Study | DIPM Council" />
          <meta name="keywords" content="Case Study | DIPM Council" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-dipm-council"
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
          {/* <Social /> */}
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
