import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyInfiwidow/Banner";
import Overview from "./../../Elements/CaseStudyInfiwidow/Overview";
import Challenges from "./../../Elements/CaseStudyInfiwidow/Challenges";
import VideoBg from "./../../Elements/CaseStudyInfiwidow/VideoSection";
import Results from "./../../Elements/CaseStudyInfiwidow/Results";
import Social from "./../../Elements/CaseStudyInfiwidow/Social";
import ClientsReview from "./../../Elements/CaseStudyInfiwidow/ClientReview";

import { Helmet } from "react-helmet";
var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Infiwindow</title>
          <meta name="description" content="Case Study | Infiwindow" />
          <meta name="keywords" content="Case Study | Infiwindow" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-infiwindow"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          {/* <Solutions /> */}
          <VideoBg />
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
