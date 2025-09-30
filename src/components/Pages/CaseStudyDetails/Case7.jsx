import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudySSR/Banner";
import Innovation from "./../../Elements/CaseStudySSR/Innovation";
import Overview from "./../../Elements/CaseStudySSR/Overview";
import Techstack from "./../../Elements/CaseStudySSR/Techstack";
import Challenges from "./../../Elements/CaseStudySSR/Challenges";
import Solutions from "./../../Elements/CaseStudySSR/Solutions";
import Results from "./../../Elements/CaseStudySSR/Results";
import Social from "./../../Elements/CaseStudySSR/Social";
import VideoBg from "./../../Elements/CaseStudySSR/VideoSection";
import ClientsReview from "./../../Elements/CaseStudySSR/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case2() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | SSR Studio</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-ssrstudio"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          <Solutions />
          <VideoBg />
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
