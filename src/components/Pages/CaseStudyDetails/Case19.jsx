import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyJindalTiles/Banner";
import Innovation from "./../../Elements/CaseStudyJindalTiles/Innovation";
import Overview from "./../../Elements/CaseStudyJindalTiles/Overview";
import Techstack from "./../../Elements/CaseStudyJindalTiles/Techstack";
import Challenges from "./../../Elements/CaseStudyJindalTiles/Challenges";
import Solutions from "./../../Elements/CaseStudyJindalTiles/Solutions";
import VideoBg from "./../../Elements/CaseStudyJindalTiles/VideoSection";
import Results from "./../../Elements/CaseStudyJindalTiles/Results";
import Social from "./../../Elements/CaseStudyJindalTiles/Social";
import ClientsReview from "./../../Elements/CaseStudyJindalTiles/ClientReview";
import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Jindal Tiles</title>
          <meta name="description" content="Case Study | Jindal Tiles" />
          <meta name="keywords" content="Case Study | Jindal Tiles" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-jindaltiles"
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
