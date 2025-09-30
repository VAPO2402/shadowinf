import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyShriMahalaxmi/Banner";
import Innovation from "./../../Elements/CaseStudyShriMahalaxmi/Innovation";
import Overview from "./../../Elements/CaseStudyShriMahalaxmi/Overview";
import Techstack from "./../../Elements/CaseStudyShriMahalaxmi/Techstack";
import Challenges from "./../../Elements/CaseStudyShriMahalaxmi/Challenges";
import Results from "./../../Elements/CaseStudyShriMahalaxmi/Results";
import Social from "./../../Elements/CaseStudyShriMahalaxmi/Social";
import ClientsReview from "./../../Elements/CaseStudyShriMahalaxmi/ClientReview";
import Solution from "./../../Elements/CaseStudyShriMahalaxmi/Solutions";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

function Case5() {
  return (
    <div>
      {" "}
      <>
        <Helmet>
          <title>Case Study | Shri Mahalaxmi Associates</title>
          <meta
            name="description"
            content="Case Study | Shri Mahalaxmi Associates"
          />
          <meta
            name="keywords"
            content="Case Study | Shri Mahalaxmi Associates"
          />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-shrimahalaxmiassociates"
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

export default Case5;
