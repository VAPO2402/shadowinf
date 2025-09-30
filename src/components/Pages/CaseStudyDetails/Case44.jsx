import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyNascentkraft/Banner";
import Overview from "./../../Elements/CaseStudyNascentkraft/Overview";
import Challenges from "./../../Elements/CaseStudyNascentkraft/Challenges";
// import VideoBg from "./../../Elements/CaseStudyNascentkraft/VideoSection";
import Results from "./../../Elements/CaseStudyNascentkraft/Results";
import Social from "./../../Elements/CaseStudyNascentkraft/Social";
import ClientsReview from "./../../Elements/CaseStudyNascentkraft/ClientReview";

import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Nascentkraft</title>
          <meta name="description" content="Case Study | Nascentkraft" />
          <meta name="keywords" content="Case Study | Nascentkraft" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-nascentkraft"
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
