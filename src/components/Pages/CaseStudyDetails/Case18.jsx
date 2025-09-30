import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyEngraversSign/Banner";
import Innovation from "./../../Elements/CaseStudyEngraversSign/Innovation";
import Overview from "./../../Elements/CaseStudyEngraversSign/Overview";
import Techstack from "./../../Elements/CaseStudyEngraversSign/Techstack";
import Challenges from "./../../Elements/CaseStudyEngraversSign/Challenges";
import Solutions from "./../../Elements/CaseStudyEngraversSign/Solutions";
import VideoBg from "./../../Elements/CaseStudyEngraversSign/VideoSection";
import Results from "./../../Elements/CaseStudyEngraversSign/Results";
import Social from "./../../Elements/CaseStudyEngraversSign/Social";
import ClientsReview from "./../../Elements/CaseStudyEngraversSign/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Engravers Sign</title>
          <meta name="description" content="Case Study | Engravers Sign" />
          <meta name="keywords" content="Case Study | Engravers Sign" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-engraverssign"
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
