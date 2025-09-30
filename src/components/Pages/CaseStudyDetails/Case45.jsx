import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyBeneesse/Banner";
import Overview from "./../../Elements/CaseStudyBeneesse/Overview";
import Challenges from "./../../Elements/CaseStudyBeneesse/Challenges";
// import VideoBg from "./../../Elements/CaseStudyBeneesse/VideoSection";
import Results from "./../../Elements/CaseStudyBeneesse/Results";
import Social from "./../../Elements/CaseStudyBeneesse/Social";
import ClientsReview from "./../../Elements/CaseStudyBeneesse/ClientReview";

import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Bene Esse</title>
          <meta name="description" content="Case Study | Bene Esse" />
          <meta name="keywords" content="Case Study | Bene Esse" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-beneesse"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          {/* <Solutions /> */}
          {/* <VideoBg /> */}
          <Results />
          <Social />
     
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
