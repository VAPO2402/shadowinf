import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyTatvaBir/Banner";
import Innovation from "./../../Elements/CaseStudyTatvaBir/Innovation";
import Overview from "./../../Elements/CaseStudyTatvaBir/Overview";
import Techstack from "./../../Elements/CaseStudyTatvaBir/Techstack";
import Challenges from "./../../Elements/CaseStudyTatvaBir/Challenges";
import Solutions from "./../../Elements/CaseStudyTatvaBir/Solutions";
import Results from "./../../Elements/CaseStudyTatvaBir/Results";
import Social from "./../../Elements/CaseStudyTatvaBir/Social";
import ClientsReview from "./../../Elements/CaseStudyTatvaBir/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case2() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | TatvaBir Resorts</title>
          <meta name="description" content="" />
          <meta name="keywords" content="" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-tatvabirresort"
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
