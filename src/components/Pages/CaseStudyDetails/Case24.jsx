import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudySGPublicSchool/Banner";
import Innovation from "./../../Elements/CaseStudySGPublicSchool/Innovation";
import Overview from "./../../Elements/CaseStudySGPublicSchool/Overview";
import Techstack from "./../../Elements/CaseStudySGPublicSchool/Techstack";
import Challenges from "./../../Elements/CaseStudySGPublicSchool/Challenges";
import Solutions from "./../../Elements/CaseStudySGPublicSchool/Solutions";
import VideoBg from "./../../Elements/CaseStudySGPublicSchool/VideoSection";
import Results from "./../../Elements/CaseStudySGPublicSchool/Results";
import Social from "./../../Elements/CaseStudySGPublicSchool/Social";
import ClientsReview from "./../../Elements/CaseStudySGPublicSchool/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | SG Public School</title>
          <meta name="description" content="Case Study | SG Public School" />
          <meta name="keywords" content="Case Study | SG Public School" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-sg-public-school"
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
