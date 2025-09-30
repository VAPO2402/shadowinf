import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyDavidTheTreeGuy/Banner";
import Innovation from "./../../Elements/CaseStudyDavidTheTreeGuy/Innovation";
import Overview from "./../../Elements/CaseStudyDavidTheTreeGuy/Overview";
import Techstack from "./../../Elements/CaseStudyDavidTheTreeGuy/Techstack";
import Challenges from "./../../Elements/CaseStudyDavidTheTreeGuy/Challenges";
import Solutions from "./../../Elements/CaseStudyDavidTheTreeGuy/Solutions";
import Results from "./../../Elements/CaseStudyDavidTheTreeGuy/Results";
import Social from "./../../Elements/CaseStudyDavidTheTreeGuy/Social";
import ClientsReview from "./../../Elements/CaseStudyDavidTheTreeGuy/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case2() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | David The Tree Guy</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-davidthetreeguy"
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
