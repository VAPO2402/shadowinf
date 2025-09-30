import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudySantoshAcademia/Banner";
import Innovation from "./../../Elements/CaseStudySantoshAcademia/Innovation";
import Overview from "./../../Elements/CaseStudySantoshAcademia/Overview";
import Techstack from "./../../Elements/CaseStudySantoshAcademia/Techstack";
import Challenges from "./../../Elements/CaseStudySantoshAcademia/Challenges";
import Solutions from "./../../Elements/CaseStudySantoshAcademia/Solutions";
import VideoBg from "./../../Elements/CaseStudySantoshAcademia/VideoSection";
import Results from "./../../Elements/CaseStudySantoshAcademia/Results";
import Social from "./../../Elements/CaseStudySantoshAcademia/Social";
import ClientsReview from "./../../Elements/CaseStudySantoshAcademia/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Santosh Academia</title>
          <meta name="description" content="Case Study | Santosh Academia" />
          <meta name="keywords" content="Case Study | Santosh Academia" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-santoshacademia"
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
