import React from "react";
import Header2 from "./../../Common/Header3";
import Footer2 from "./../../Common/Footer2";
import Banner from "./../../Elements/CaseStudyStarkids/Banner";
import Overview from "./../../Elements/CaseStudyStarkids/Overview";
import Challenges from "./../../Elements/CaseStudyStarkids/Challenges";
import Results from "./../../Elements/CaseStudyStarkids/Results";
import Social from "./../../Elements/CaseStudyStarkids/Social";
import ClientsReview from "./../../Elements/CaseStudyStarkids/ClientReview";

import { Helmet } from "react-helmet";

var bnrimg = require("./../../../images/banner/5.jpg");

class OurHistory extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Case Study | Starkids</title>
          <meta name="description" content="Case Study | Starkids" />
          <meta name="keywords" content="Case Study | Starkids" />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study-starkids"
          />
        </Helmet>
        <Header2 />
        <div className="page-content case__study__page">
          <Banner />
          <Overview />
          <Challenges />
          {/* <Solutions /> */}

          <Results />
          {/* <Social /> */}
     
          <ClientsReview />
        </div>

        <Footer2 />
      </>
    );
  }
}

export default OurHistory;
