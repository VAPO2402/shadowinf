import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyOmSaiDrivingSchool/Banner";
import Innovation from "./../../Elements/CaseStudyOmSaiDrivingSchool/Innovation";
import Overview from "./../../Elements/CaseStudyOmSaiDrivingSchool/Overview";
import Techstack from "./../../Elements/CaseStudyOmSaiDrivingSchool/Techstack";
import Challenges from "./../../Elements/CaseStudyOmSaiDrivingSchool/Challenges";
import Solutions from "./../../Elements/CaseStudyOmSaiDrivingSchool/Solutions";
import VideoBg from "./../../Elements/CaseStudyOmSaiDrivingSchool/VideoSection";
import Results from "./../../Elements/CaseStudyOmSaiDrivingSchool/Results";
import Social from "./../../Elements/CaseStudyOmSaiDrivingSchool/Social";
import ClientsReview from "./../../Elements/CaseStudyOmSaiDrivingSchool/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Om Sai Driving School</title>
          <meta
            name="description"
            content="Case Study | Om Sai Driving School"
          />
          <meta name="keywords" content="Case Study | Om Sai Driving School" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-omsaidriving"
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
