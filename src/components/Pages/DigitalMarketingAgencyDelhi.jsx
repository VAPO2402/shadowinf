import React from "react";
import Header2 from "./../Common/Header3";
import Footer from "./../Common/Footer";
import Footer2 from "./../Common/Footer2";
import DigitalMarketingAgencyDelhi from "./../Elements/DigitalMarketingAgencyDelhi";
import { Helmet } from "react-helmet";

var bnrimg = require("../../images/banner/shadow-banner-19.jpg");

class Service1 extends React.Component {
  render() {
    return (
      <>
        <Helmet>
          <title>Digital Marketing Agency in Delhi | Shadow infosystem</title>
          <meta name="description" content="Elevate your online presence with the best digital marketing agency in Delhi. Get expert services of SEO, social media, and PPC tailored for your success" />
          <meta name="keywords" content="Digital marketing agency in Delhi" />
          <link rel="canonical" href=" https://www.shadowinfosystem.com/digital-marketing-agency-delhi" />
        </Helmet>
        <Header2 />
        <div className="page-content">
          <DigitalMarketingAgencyDelhi />
        </div>

        <Footer2 />
      </>
    );
  }
}
export default Service1;
