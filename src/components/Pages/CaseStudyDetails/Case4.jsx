import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyAshoka/Banner";
import Innovation from "./../../Elements/CaseStudyStteresa/Innovation";
import Overview from "./../../Elements/CaseStudyAshoka/Overview";
import Techstack from "./../../Elements/CaseStudyAshoka/Techstack";
import Challenges from "./../../Elements/CaseStudyAshoka/Challenges";
import Results from "./../../Elements/CaseStudyAshoka/Results";
import Social from "./../../Elements/CaseStudyAshoka/Social";
import ClientsReview from "./../../Elements/CaseStudyAshoka/ClientReview";
import Solution from "./../../Elements/CaseStudyAshoka/Solution";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case4() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | Ashoka Institute</title>
          <meta name="description" content="Case Study | Ashoka Institute" />
          <meta name="keywords" content="Case Study | Ashoka Institute" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-ashoka-institute"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          <Solution />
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

export default Case4;
