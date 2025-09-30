import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyAdvancedAmorphous/Banner";
import Innovation from "./../../Elements/CaseStudyAdvancedAmorphous/Innovation";
import Overview from "./../../Elements/CaseStudyAdvancedAmorphous/Overview";
import Techstack from "./../../Elements/CaseStudyAdvancedAmorphous/Techstack";
import Challenges from "./../../Elements/CaseStudyAdvancedAmorphous/Challenges";
import Solutions from "./../../Elements/CaseStudyAdvancedAmorphous/Solutions";
import VideoBg from "./../../Elements/CaseStudyAdvancedAmorphous/VideoSection";
import Results from "./../../Elements/CaseStudyAdvancedAmorphous/Results";
import Social from "./../../Elements/CaseStudyAdvancedAmorphous/Social";
import ClientsReview from "./../../Elements/CaseStudyAdvancedAmorphous/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Advanced Amorphous</title>
          <meta name="description" content="Case Study | Advanced Amorphous" />
          <meta name="keywords" content="Case Study | Advanced Amorphous" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-advanced-amorphous"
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
