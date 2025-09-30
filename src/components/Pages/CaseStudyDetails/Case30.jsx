import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyEsheesh/Banner";
import Innovation from "./../../Elements/CaseStudyEsheesh/Innovation";
import Overview from "./../../Elements/CaseStudyEsheesh/Overview";
import Techstack from "./../../Elements/CaseStudyEsheesh/Techstack";
import Challenges from "./../../Elements/CaseStudyEsheesh/Challenges";
import Solutions from "./../../Elements/CaseStudyEsheesh/Solutions";
import VideoBg from "./../../Elements/CaseStudyEsheesh/VideoSection";
import Results from "./../../Elements/CaseStudyEsheesh/Results";
import Social from "./../../Elements/CaseStudyEsheesh/Social";
import ClientsReview from "./../../Elements/CaseStudyEsheesh/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Esheesh</title>
          <meta name="description" content="Case Study | Esheesh" />
          <meta name="keywords" content="Case Study | Esheesh" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-esheesh"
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
