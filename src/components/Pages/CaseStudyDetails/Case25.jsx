import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudySymmetryDentals/Banner";
import Innovation from "./../../Elements/CaseStudySymmetryDentals/Innovation";
import Overview from "./../../Elements/CaseStudySymmetryDentals/Overview";
import Techstack from "./../../Elements/CaseStudySymmetryDentals/Techstack";
import Challenges from "./../../Elements/CaseStudySymmetryDentals/Challenges";
import Solutions from "./../../Elements/CaseStudySymmetryDentals/Solutions";
import VideoBg from "./../../Elements/CaseStudySymmetryDentals/VideoSection";
import Results from "./../../Elements/CaseStudySymmetryDentals/Results";
import Social from "./../../Elements/CaseStudySymmetryDentals/Social";
import ClientsReview from "./../../Elements/CaseStudySymmetryDentals/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Symmetry Dentals</title>
          <meta name="description" content="Case Study | Symmetry Dentals" />
          <meta name="keywords" content="Case Study | Symmetry Dentals" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-symmetry-dentals"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          {/* <Overview /> */}
          <Challenges />
          {/* <Solutions /> */}
          <VideoBg />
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
