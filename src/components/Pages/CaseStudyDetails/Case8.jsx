import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyRoadLoad/Banner";
import Innovation from "./../../Elements/CaseStudyRoadLoad/Innovation";
import Overview from "./../../Elements/CaseStudyRoadLoad/Overview";
import Techstack from "./../../Elements/CaseStudyRoadLoad/Techstack";
import Challenges from "./../../Elements/CaseStudyRoadLoad/Challenges";
import Solutions from "./../../Elements/CaseStudyRoadLoad/Solutions";
import Results from "./../../Elements/CaseStudyRoadLoad/Results";
import Social from "./../../Elements/CaseStudyRoadLoad/Social";
import ClientsReview from "./../../Elements/CaseStudyRoadLoad/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case2() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | Roadload EcoXpress Pvt. Ltd.</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link rel="canonical" href="https://www.shadowinfosystem.com/" />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          <Results />
          <Social />
          <Techstack />
          {/* <Innovation /> */}
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    </div>
  );
}

export default Case2;
