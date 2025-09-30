import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyMeridianIVF/Banner";
import Innovation from "./../../Elements/CaseStudyMeridianIVF/Innovation";
import Overview from "./../../Elements/CaseStudyMeridianIVF/Overview";
import Techstack from "./../../Elements/CaseStudyMeridianIVF/Techstack";
import Challenges from "./../../Elements/CaseStudyMeridianIVF/Challenges";
import Solutions from "./../../Elements/CaseStudyMeridianIVF/Solutions";
import Results from "./../../Elements/CaseStudyMeridianIVF/Results";
import Social from "./../../Elements/CaseStudyMeridianIVF/Social";
import ClientsReview from "./../../Elements/CaseStudyMeridianIVF/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case2() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | Meridian IVF</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-meridianivf"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          <Solutions />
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
