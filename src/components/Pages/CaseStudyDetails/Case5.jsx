import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyAllwaysLogistics/Banner";
import Innovation from "./../../Elements/CaseStudyAllwaysLogistics/Innovation";
import Overview from "./../../Elements/CaseStudyAllwaysLogistics/Overview";
import Techstack from "./../../Elements/CaseStudyAllwaysLogistics/Techstack";
import Challenges from "./../../Elements/CaseStudyAllwaysLogistics/Challenges";
import Results from "./../../Elements/CaseStudyAllwaysLogistics/Results";
import Social from "./../../Elements/CaseStudyAllwaysLogistics/Social";
import ClientsReview from "./../../Elements/CaseStudyAllwaysLogistics/ClientReview";
import Solution from "./../../Elements/CaseStudyAllwaysLogistics/Solutions";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case5() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | Allways Logistics</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-allwayslogistics"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          {/* <Solution /> */}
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

export default Case5;
