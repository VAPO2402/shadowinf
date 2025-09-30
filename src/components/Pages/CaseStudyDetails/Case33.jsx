import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyAUSunflower/Banner";
import Innovation from "./../../Elements/CaseStudyAUSunflower/Innovation";
import Overview from "./../../Elements/CaseStudyAUSunflower/Overview";
import Techstack from "./../../Elements/CaseStudyAUSunflower/Techstack";
import Challenges from "./../../Elements/CaseStudyAUSunflower/Challenges";
import Solutions from "./../../Elements/CaseStudyAUSunflower/Solutions";
import VideoBg from "./../../Elements/CaseStudyAUSunflower/VideoSection";
import Results from "./../../Elements/CaseStudyAUSunflower/Results";
import Social from "./../../Elements/CaseStudyAUSunflower/Social";
import ClientsReview from "./../../Elements/CaseStudyAUSunflower/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | AU Sunflower</title>
          <meta name="description" content="Case Study | AU Sunflower" />
          <meta name="keywords" content="Case Study | AU Sunflower" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-ausunflower"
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
