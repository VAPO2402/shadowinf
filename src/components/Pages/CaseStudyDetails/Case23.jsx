import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyGeetanjaliDentals/Banner";
import Innovation from "./../../Elements/CaseStudyGeetanjaliDentals/Innovation";
import Overview from "./../../Elements/CaseStudyGeetanjaliDentals/Overview";
import Techstack from "./../../Elements/CaseStudyGeetanjaliDentals/Techstack";
import Challenges from "./../../Elements/CaseStudyGeetanjaliDentals/Challenges";
import Solutions from "./../../Elements/CaseStudyGeetanjaliDentals/Solutions";
import VideoBg from "./../../Elements/CaseStudyGeetanjaliDentals/VideoSection";
import Results from "./../../Elements/CaseStudyGeetanjaliDentals/Results";
import Social from "./../../Elements/CaseStudyGeetanjaliDentals/Social";
import ClientsReview from "./../../Elements/CaseStudyGeetanjaliDentals/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Geetanjali 32 Dentals</title>
          <meta
            name="description"
            content="Case Study | Geetanjali 32 Dentals"
          />
          <meta name="keywords" content="Case Study | Geetanjali 32 Dentals" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-geetanjali-dentals"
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
