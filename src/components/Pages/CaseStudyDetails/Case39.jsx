import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyIMRMedia/Banner";
import Innovation from "./../../Elements/CaseStudyIMRMedia/Innovation";
import Overview from "./../../Elements/CaseStudyIMRMedia/Overview";
import Techstack from "./../../Elements/CaseStudyIMRMedia/Techstack";
import Challenges from "./../../Elements/CaseStudyIMRMedia/Challenges";
import Solutions from "./../../Elements/CaseStudyIMRMedia/Solutions";
import VideoBg from "./../../Elements/CaseStudyIMRMedia/VideoSection";
import Results from "./../../Elements/CaseStudyIMRMedia/Results";
import Social from "./../../Elements/CaseStudyIMRMedia/Social";
import ClientsReview from "./../../Elements/CaseStudyIMRMedia/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | IMR Media</title>
          <meta name="description" content="Case Study | IMR Media" />
          <meta name="keywords" content="Case Study | IMR Media" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-imr-media"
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
