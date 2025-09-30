import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyCENJOWS/Banner";
import Innovation from "./../../Elements/CaseStudyCENJOWS/Innovation";
import Overview from "./../../Elements/CaseStudyCENJOWS/Overview";
import Techstack from "./../../Elements/CaseStudyCENJOWS/Techstack";
import Challenges from "./../../Elements/CaseStudyCENJOWS/Challenges";
import Solutions from "./../../Elements/CaseStudyCENJOWS/Solutions";
import VideoBg from "./../../Elements/CaseStudyCENJOWS/VideoSection";
import Results from "./../../Elements/CaseStudyCENJOWS/Results";
import Social from "./../../Elements/CaseStudyCENJOWS/Social";
import ClientsReview from "./../../Elements/CaseStudyCENJOWS/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | CENJOWS</title>
          <meta name="description" content="Case Study | CENJOWS" />
          <meta name="keywords" content="Case Study | CENJOWS" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-cenjows"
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
